import React, { useState, useEffect } from 'react';

export default function RestockPredictions({ shopId }) {
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/ml/predict-restock/${shopId}?days=${days}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setPredictions(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching predictions:", err);
        setLoading(false);
      });
  }, [shopId, days]);

  // We added predictions?.predictions to catch the exact JSON Python is sending!
  const suggestionsList = Array.isArray(predictions)
    ? predictions
    : (predictions?.predictions || predictions?.suggestions || predictions?.predicted || predictions?.data || []);

  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb', height: '100%', boxSizing: 'border-box' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', margin: 0, display: 'flex', alignItems: 'center' }}>
          <span style={{ marginRight: '8px' }}>🔮</span> Demand Forecast
        </h3>
        <div style={{ display: 'flex', gap: '6px' }}>
          {[3, 7, 14].map(d => (
            <button
              key={d}
              onClick={() => setDays(d)}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: days === d ? '#93c5fd' : '#e5e7eb',
                backgroundColor: days === d ? '#eff6ff' : '#ffffff',
                color: days === d ? '#1d4ed8' : '#6b7280',
                cursor: 'pointer',
                fontWeight: days === d ? '600' : '500',
                fontSize: '0.75rem'
              }}
            >
              {d}D
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div style={{ color: '#6b7280', padding: '20px 0' }}>Crunching the numbers...</div>
      ) : suggestionsList.length === 0 ? (
        <div style={{ color: '#6b7280', padding: '20px 0' }}>Not enough sales history to predict.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto', maxHeight: '300px' }}>
          {suggestionsList.map((item, idx) => {

            const name = item.name || item.product || item._id || "Unknown";
            // We added item.suggested_qty to perfectly match your Python backend!
            const qty = item.suggested_qty || item.suggested_purchase || item.predicted_qty || item.quantity || item.suggested || item.qty || 0;

            return (
              <div key={idx} style={{ padding: '12px 16px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', color: '#334155', fontSize: '0.875rem' }}>{name}</span>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: '0 0 2px 0', fontWeight: '700', color: '#0ea5e9', fontSize: '1rem' }}>
                    +{qty} units
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  );
}