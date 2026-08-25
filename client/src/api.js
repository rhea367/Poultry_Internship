const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Request failed');
  }

  return response.json();
}

export const api = {
  getShops: () => request('/shops'),
  getItems: (shopId) => request(`/shops/${shopId}/items`),
  updateItemRate: (shopId, itemId, rate) =>
    request(`/shops/${shopId}/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ rate })
    }),
  getSales: (shopId, date) => request(`/shops/${shopId}/sales${date ? `?date=${encodeURIComponent(date)}` : ''}`),
  createSale: (shopId, sale) =>
    request(`/shops/${shopId}/sales`, {
      method: 'POST',
      body: JSON.stringify(sale)
    }),
  updateSale: (shopId, saleId, sale) =>
    request(`/shops/${shopId}/sales/${saleId}`, {
      method: 'PATCH',
      body: JSON.stringify(sale)
    }),
  deleteSale: (shopId, saleId) =>
    request(`/shops/${shopId}/sales/${saleId}`, {
      method: 'DELETE'
    }),
  getPurchases: (shopId) => request(`/shops/${shopId}/purchases`),
  createPurchase: (shopId, purchase) =>
    request(`/shops/${shopId}/purchases`, {
      method: 'POST',
      body: JSON.stringify(purchase)
    }),
  updatePurchase: (shopId, purchaseId, purchase) =>
    request(`/shops/${shopId}/purchases/${purchaseId}`, {
      method: 'PATCH',
      body: JSON.stringify(purchase)
    }),
  deletePurchase: (shopId, purchaseId) =>
    request(`/shops/${shopId}/purchases/${purchaseId}`, {
      method: 'DELETE'
    }),
  getStockBalance: (shopId) => request(`/shops/${shopId}/stock-balance`),
  getLowStock: (shopId) => request(`/shops/${shopId}/low-stock`),
  getMissingStock: (shopId) => request(`/shops/${shopId}/missing-stock`),
  getSummary: (shopId) => request(`/shops/${shopId}/summary`)
};
