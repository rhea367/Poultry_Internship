# ML Handoff Notes

This project is a fullstack poultry shop owner dashboard. The frontend and backend are already connected, and MongoDB stores shop-wise sales, purchases, item rates, stock balance, low-stock alerts, and missing-stock entries.

## Current Tech Stack

- Frontend: React.js + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas
- Planned ML/analytics: weekly summary, missing product/stock insights, demand/restock suggestions

## How To Run

From the project root:

```powershell
npm install
npm.cmd run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

## Environment Setup

Create `server/.env` using `server/.env.example`.

Do not commit or share the real `server/.env` file publicly because it contains the MongoDB password.

## What Is Already Done

- Main company page: `AVIVA CHICKENS`
- Four shop branches:
  - `AHANA CHICKENS`
  - `UDUPI CHICKENS`
  - `AVIVA CHICKENS`
  - `ARUN POULTRY FARM`
- Shop-wise dashboard after selecting a branch
- Add sales
- Edit/delete sales
- Daily sales report
- Sales summary report
- Add purchases
- Edit/delete purchases
- Item rate list with editable prices
- Stock balance calculation
- Low-stock alerts
- Missing-stock report
- CSV export for reports
- MongoDB backend integration

## Existing Backend API

Base URL:

```text
http://localhost:5000/api
```

Shop APIs:

```text
GET /shops
GET /shops/:shopId
```

Items:

```text
GET /shops/:shopId/items
PATCH /shops/:shopId/items/:itemId
```

Sales:

```text
GET /shops/:shopId/sales
GET /shops/:shopId/sales?date=YYYY-MM-DD
POST /shops/:shopId/sales
PATCH /shops/:shopId/sales/:saleId
DELETE /shops/:shopId/sales/:saleId
```

Purchases:

```text
GET /shops/:shopId/purchases
POST /shops/:shopId/purchases
PATCH /shops/:shopId/purchases/:purchaseId
DELETE /shops/:shopId/purchases/:purchaseId
```

Stock and summary:

```text
GET /shops/:shopId/stock-balance
GET /shops/:shopId/low-stock
GET /shops/:shopId/missing-stock
GET /shops/:shopId/summary
```

## Important Data Fields

Sale:

```js
{
  shop,
  date,
  time,
  name,
  qty,
  rate,
  total
}
```

Purchase:

```js
{
  shop,
  date,
  name,
  qty,
  unit
}
```

Item:

```js
{
  shop,
  name,
  rate,
  unit
}
```

Missing stock:

```js
{
  shop,
  date,
  name,
  missing,
  loss,
  unit
}
```

## ML Work Suggested

The ML part can be built in stages.

1. Weekly sales summary

Use the sales collection and group data by shop, week, and product.

Expected output:

```js
{
  shopId,
  weekStart,
  weekEnd,
  totalSales,
  totalBills,
  topProducts,
  slowProducts,
  dailyBreakdown
}
```

2. Missing product / stock insight

Use purchases, sales, and missing-stock data to find products where available stock is low or stock variance is high.

Expected output:

```js
{
  shopId,
  riskyProducts,
  estimatedLoss,
  productsToCheck,
  suggestedRestock
}
```

3. Demand prediction

Use past sales quantity per product to estimate how much stock each shop may need next week.

Simple approach:

```text
average daily sales quantity * 7 days + safety buffer
```

Better approach:

```text
rolling average or regression model using date, product, quantity, rate, and shop
```

## Suggested ML Integration Design

Option A: Keep it inside Node.js first

- Add new Express routes like `/api/ml/weekly-summary/:shopId`
- Use MongoDB data
- Return computed insights to React
- This is quickest for local integration

Option B: Python ML microservice

- Create a new `ml-service` folder
- Use Flask or FastAPI
- Node backend sends MongoDB data to Python service
- Python returns prediction/summary JSON

Suggested Python service URLs:

```text
POST http://localhost:8000/weekly-summary
POST http://localhost:8000/missing-products
POST http://localhost:8000/restock-prediction
```

## Initial ML Task

Start with weekly summary because the sales data is already available.

Use this endpoint to get data:

```text
GET http://localhost:5000/api/shops/:shopId/sales
```

Then calculate:

- Total sales for the week
- Total quantity sold
- Number of bills
- Best-selling products
- Lowest-selling products
- Day with highest sales

After that, connect the output back to the React dashboard as a new `ML Insights` section.
