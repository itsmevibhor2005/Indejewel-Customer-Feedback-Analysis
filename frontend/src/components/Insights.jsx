import { useState } from 'react';
import { getInsights } from '../services/api';

export default function Insights({ productId }) {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getInsights(productId);
      setInsights(data.insights || []);
    } catch (e) {
      setError(e.message || 'Failed to generate insights');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Insight Generator</h2>
      <button onClick={generate} disabled={loading}>{loading ? 'Generating...' : 'Generate Insights'}</button>
      {error && <p className="error">{error}</p>}
      {insights.length === 0 && !loading ? (
        <p className="muted" style={{ marginTop: 8 }}>No insights yet—submit some feedback and generate again.</p>
      ) : (
        <ul className="insights">
          {insights.map((i, idx) => (
            <li key={idx}>💡 {i}</li>
          ))}
        </ul>
      )}
    </div>
  );
}