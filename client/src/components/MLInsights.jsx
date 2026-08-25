import React, { useState, useEffect } from 'react';

export default function MLInsights({ shopId }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/ml/weekly-summary/${shopId}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setSummary(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching summary:", err);
        setLoading(false);
      });
  }, [shopId]);

  if (loading) return <div style={{ padding: '16px', color: '#6b7280' }}>Analyzing this week's performance...</div>;
  if (!summary) return <div style={{ padding: '16px', color: '#6b7280' }}>Not enough sales data yet.</div>;

  // Added totalQtySold to perfectly match your JSON output
  const totalRev = summary.totalSales || summary.totalRevenue || summary.total_sales || 0;
  const totalVol = summary.totalQtySold || summary.totalVolume || summary.totalQty || summary.totalQuantity || 0;
  const totalBills = summary.totalBills || summary.bills || summary.total_bills || 0;

  const fastItems = summary.topProducts || summary.fastMoving || summary.top_products || [];
  const slowItems = summary.slowProducts || summary.slowMoving || summary.slow_products || [];

  // Added qtySold to correctly pull the weights for the individual items
  const getQty = (item) => item.qtySold || item.qty || item.quantity || item.totalQty || item.total_qty || 0;
  const getName = (item) => item._id || item.name || item.product || "Unknown Product";

  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb', height: '100%', boxSizing: 'border-box' }}>

      <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', margin: '0 0 20px 0', display: 'flex', alignItems: 'center' }}>
        <span style={{ marginRight: '8px' }}>📈</span> AI Weekly Summary
      </h3>

      {/* Top Metrics Row */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '100px', backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <p style={{ margin: '0 0 4px 0', fontSize: '0.875rem', color: '#166534' }}>Total Revenue</p>
          <p style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700', color: '#15803d' }}>₹{totalRev}</p>
        </div>

        <div style={{ flex: 1, minWidth: '100px', backgroundColor: '#eff6ff', padding: '16px', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
          <p style={{ margin: '0 0 4px 0', fontSize: '0.875rem', color: '#1e40af' }}>Total Volume</p>
          <p style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700', color: '#1d4ed8' }}>{totalVol} kg</p>
        </div>

        <div style={{ flex: 1, minWidth: '100px', backgroundColor: '#fefce8', padding: '16px', borderRadius: '8px', border: '1px solid #fef08a' }}>
          <p style={{ margin: '0 0 4px 0', fontSize: '0.875rem', color: '#854d0e' }}>Customer Bills</p>
          <p style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700', color: '#a16207' }}>{totalBills}</p>
        </div>
      </div>

      {/* Top & Slow Products Lists */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>

        {/* Fast Moving */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', margin: '0 0 12px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Fast Moving Products
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {fastItems.slice(0, 3).map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', backgroundColor: '#f9fafb', borderRadius: '6px', border: '1px solid #f3f4f6' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>{getName(item)}</span>
                <span style={{ fontSize: '0.875rem', color: '#10b981', fontWeight: '600' }}>{getQty(item)} kg</span>
              </div>
            ))}
          </div>
        </div>

        {/* Slow Moving */}
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ fontSize: '0.75rem', fontWeight: '700', color: '#6b7280', margin: '0 0 12px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Slow Moving Products
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {slowItems.slice(0, 3).map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 12px', backgroundColor: '#f9fafb', borderRadius: '6px', border: '1px solid #f3f4f6' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151' }}>{getName(item)}</span>
                <span style={{ fontSize: '0.875rem', color: '#ef4444', fontWeight: '600' }}>{getQty(item)} kg</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}