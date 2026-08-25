import React, { useState, useEffect } from 'react';

export default function MissingStockInsights({ shopId }) {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/ml/missing-insights/${shopId}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setInsights(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching missing insights:", err);
        setLoading(false);
      });
  }, [shopId]);

  if (loading) return <div style={{ padding: '16px', color: '#6b7280' }}>Analyzing stock variance...</div>;
  if (!insights) return <div style={{ padding: '16px', color: '#6b7280' }}>Waiting for AI data...</div>;

  // Bulletproof fallbacks to catch Python's variable names
  const riskyProducts = insights.riskyProducts || insights.risky_products || [];
  const estimatedLoss = insights.estimatedLoss || insights.estimated_loss || 0;
  const productsToCheck = insights.productsToCheck || insights.products_to_check || [];

  if (riskyProducts.length === 0) {
     return (
       <div style={{ padding: '24px', backgroundColor: '#f0fdf4', color: '#15803d', borderRadius: '8px', border: '1px solid #bbf7d0', width: '100%', boxSizing: 'border-box' }}>
         ✅ All stock for {shopId} is perfectly accounted for! No missing items.
       </div>
     );
  }

  return (
    <div style={{ backgroundColor: '#fff1f2', padding: '24px', borderRadius: '8px', border: '1px solid #fecdd3', width: '100%', boxSizing: 'border-box' }}>

      <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#9f1239', display: 'flex', alignItems: 'center', margin: '0 0 16px 0' }}>
        <span style={{ marginRight: '8px' }}>⚠️</span> Stock Discrepancy Alerts
      </h3>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ color: '#b91c1c', margin: '0 0 8px 0' }}>
          Estimated Value at Risk: <span style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>₹{estimatedLoss}</span>
        </p>
        <p style={{ fontSize: '0.875rem', color: '#e11d48', margin: 0 }}>
          Products requiring immediate stock check: <strong>{productsToCheck.join(', ')}</strong>
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {riskyProducts.map((product, idx) => {
          // Safety checks for individual product keys
          const name = product.name || product.product || "Unknown";
          const purchased = product.expected_stock || product.purchased || 0;
          const sold = product.actual_sold || product.sold || 0;
          const unaccounted = product.unaccounted || product.missing || 0;

          return (
            <div key={idx} style={{ backgroundColor: '#ffffff', padding: '12px 16px', borderRadius: '6px', border: '1px solid #ffe4e6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', color: '#1f2937' }}>{name}</span>
              <div style={{ fontSize: '0.875rem', color: '#4b5563', textAlign: 'right' }}>
                <p style={{ margin: '0 0 4px 0' }}>Purchased: {purchased} | Sold: {sold}</p>
                <p style={{ color: '#dc2626', fontWeight: '700', fontSize: '0.8rem', margin: 0 }}>Unaccounted: {unaccounted} units</p>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  );
}