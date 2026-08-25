from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import pandas as pd
from datetime import datetime

app = FastAPI()


class SaleItem(BaseModel):
    date: str
    name: str
    qty: float
    rate: float


from pydantic import BaseModel
from typing import List

class PredictionRequest(BaseModel):
    sales: List[dict]
    days: int = 7 # Add this line to accept the days variable (defaulting to 7)

@app.get("/api/health")
def read_health():
    return {"status": "ML Service is healthy"}


@app.post("/api/restock-prediction")
async def predict_restock(request: PredictionRequest):
    try:
        import pandas as pd
        df = pd.DataFrame(request.sales)

        # (This is the bulletproof date fix we just added!)
        df['date'] = df['date'].astype(str).str.replace(r' GMT.*', '', regex=True)
        df['date'] = pd.to_datetime(df['date'], errors='coerce')

        predictions = []
        for product in df['name'].unique():
            product_sales = df[df['name'] == product]
            total_qty = product_sales['qty'].sum()
            # Calculate average per day (assuming 14 days of history)
            daily_avg = total_qty / 14

            # Multiply the daily average by the requested number of days!
            recommended_restock = int(daily_avg * request.days)

            predictions.append({
                "name": product,
                "suggested_qty": recommended_restock
            })

        return {"predictions": predictions}
    except Exception as e:
        return {"error": str(e)}

class MissingStockRequest(BaseModel):
    shopId: str
    sales: List[dict] = []
    purchases: List[dict] = []
    missing_stock: List[dict] = []


@app.post("/api/missing-products")
async def analyze_missing_products(request: MissingStockRequest):
    try:
        import pandas as pd

        # Safely convert to dataframes, falling back to empty if no data exists
        sales_df = pd.DataFrame(request.sales) if request.sales else pd.DataFrame(columns=['name', 'qty', 'total'])
        purch_df = pd.DataFrame(request.purchases) if request.purchases else pd.DataFrame(columns=['name', 'qty'])

        # Aggregate total purchases per product
        if not purch_df.empty:
            purch_grouped = purch_df.groupby('name')['qty'].sum().reset_index().rename(columns={'qty': 'purchased_qty'})
        else:
            purch_grouped = pd.DataFrame(columns=['name', 'purchased_qty'])

        # Aggregate total sales per product
        if not sales_df.empty:
            sales_grouped = sales_df.groupby('name')['qty'].sum().reset_index().rename(columns={'qty': 'sold_qty'})
        else:
            sales_grouped = pd.DataFrame(columns=['name', 'sold_qty'])

        # Merge the two to find the variance (what we should have vs what we sold)
        merged = pd.merge(purch_grouped, sales_grouped, on='name', how='outer').fillna(0)
        merged['variance'] = merged['purchased_qty'] - merged['sold_qty']

        risky_products = []
        total_estimated_loss = 0
        products_to_check = []

        # Analyze the variance to flag risks
        for _, row in merged.iterrows():
            name = row['name']
            variance = row['variance']

            # If variance is highly negative, we sold MORE than we have on record (data entry error)
            # If variance is highly positive, we bought way more than we sold (missing stock / spoilage)
            if variance > 10:  # Adjust this threshold based on what is considered 'normal' loss
                products_to_check.append(name)
                risky_products.append({
                    "name": name,
                    "expected_stock": row['purchased_qty'],
                    "actual_sold": row['sold_qty'],
                    "unaccounted": variance
                })
                # Assuming an average rate of 200 per unit for the loss estimate
                total_estimated_loss += (variance * 200)

        return {
            "shopId": request.shopId,
            "riskyProducts": risky_products,
            "estimatedLoss": int(total_estimated_loss),
            "productsToCheck": products_to_check
        }

    except Exception as e:
        return {"error": str(e)}