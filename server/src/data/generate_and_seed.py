import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from pymongo import MongoClient
import os

# --- 1. Configuration ---
SHOP_ID = "UDUPI_CHICKENS"
START_DATE = datetime(2021, 1, 1)
YEARS_TO_GENERATE = 3
TOTAL_DAYS = 365 * YEARS_TO_GENERATE
MONGO_URI = "mongodb://localhost:27017/"
DB_NAME = "poultry_db"

products = {
    "Chicken - Curry Cut With Bone & Skin": {"rate": 210, "unit": "kg", "popularity": 0.35},
    "Chicken - Curry Cut Skinless": {"rate": 250, "unit": "kg", "popularity": 0.25},
    "Chicken Biryani Cut": {"rate": 240, "unit": "kg", "popularity": 0.20},
    "Whole Leg Piece": {"rate": 380, "unit": "kg", "popularity": 0.10},
    "Chicken Liver": {"rate": 90, "unit": "kg", "popularity": 0.05},
    "Live Broiler Bird": {"rate": 120, "unit": "kg", "popularity": 0.05}
}

sales_data = []
purchase_data = []
missing_stock_data = []

print("Generating 3 years of synthetic data for Udupi...")

# --- 2. Generate Data ---
for i in range(TOTAL_DAYS):
    current_date = START_DATE + timedelta(days=i)
    day_of_week = current_date.weekday()
    month = current_date.month
    year_offset = current_date.year - START_DATE.year
    date_str = current_date.strftime("%Y-%m-%d")

    inflation_multiplier = 1 + (0.07 * year_offset)

    is_fishing_ban = month in [6, 7]
    is_shravana = month == 8
    is_sunday = day_of_week == 6
    is_wednesday = day_of_week == 2

    base_customers = np.random.randint(20, 50) + (year_offset * 5)

    if is_fishing_ban:
        base_customers = int(base_customers * 1.8)
    elif is_shravana:
        base_customers = int(base_customers * 0.6)

    if is_sunday:
        base_customers = int(base_customers * 2.5)
    elif is_wednesday:
        base_customers = int(base_customers * 1.3)

    daily_qty_sold = {p: 0 for p in products}

    # Sales
    for _ in range(base_customers):
        prod_name = np.random.choice(list(products.keys()), p=[p["popularity"] for p in products.values()])
        current_rate = round((products[prod_name]["rate"] * inflation_multiplier) / 10) * 10
        qty = round(np.random.uniform(0.5, 3.0) * 2) / 2
        daily_qty_sold[prod_name] += qty

        hour = max(8, min(20, int(np.random.normal(10, 3))))
        time_str = f"{hour:02d}:{np.random.randint(0, 59):02d}"

        sales_data.append({
            "shop": SHOP_ID, "date": date_str, "time": time_str,
            "name": prod_name, "qty": float(qty), "rate": float(current_rate), "total": float(qty * current_rate)
        })

    # Purchases
    if day_of_week in [0, 3]:
        for prod_name, details in products.items():
            purchase_qty = max(10, round(daily_qty_sold[prod_name] * 3.5))
            purchase_data.append({
                "shop": SHOP_ID, "date": date_str, "name": prod_name,
                "qty": float(purchase_qty), "unit": details["unit"]
            })

    # Missing Stock
    for prod_name, details in products.items():
        if np.random.random() < 0.02:
            current_rate = round((details["rate"] * inflation_multiplier) / 10) * 10
            missing_qty = round(np.random.uniform(0.5, 2.0) * 2) / 2
            missing_stock_data.append({
                "shop": SHOP_ID, "date": date_str, "name": prod_name,
                "missing": float(missing_qty), "loss": float(missing_qty * current_rate), "unit": details["unit"]
            })

# --- 3. Save to CSV ---
output_dir = os.path.dirname(os.path.abspath(__file__))
pd.DataFrame(sales_data).to_csv(os.path.join(output_dir, "udupi_sales_3yrs.csv"), index=False)
pd.DataFrame(purchase_data).to_csv(os.path.join(output_dir, "udupi_purchases_3yrs.csv"), index=False)
pd.DataFrame(missing_stock_data).to_csv(os.path.join(output_dir, "udupi_missing_stock_3yrs.csv"), index=False)
print("CSVs generated locally.")

# --- 4. Seed MongoDB ---
print("Connecting to MongoDB...")
try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]

    print("Clearing old Udupi records...")
    db.sales.delete_many({"shop": SHOP_ID})
    db.purchases.delete_many({"shop": SHOP_ID})
    db.missingstocks.delete_many({"shop": SHOP_ID})  # Note: Mongoose usually lowercases and pluralizes collection names

    print("Inserting new records...")
    if sales_data: db.sales.insert_many(sales_data)
    if purchase_data: db.purchases.insert_many(purchase_data)
    if missing_stock_data: db.missingstocks.insert_many(missing_stock_data)

    print(f"Successfully seeded MongoDB with {len(sales_data)} sales!")
except Exception as e:
    print(f"MongoDB Error: {e}")
    print("Make sure your local MongoDB server is running.")