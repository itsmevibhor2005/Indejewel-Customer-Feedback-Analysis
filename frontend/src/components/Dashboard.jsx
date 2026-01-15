import { useEffect, useState } from 'react';
import { getSummary } from '../services/api';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function Dashboard({ productId, refreshKey }) {
  const [summary, setSummary] = useState({ sentimentCounts: { positive: 0, negative: 0, neutral: 0 }, themeCounts: { Comfort: 0, Durability: 0, Appearance: 0 }, total: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setError('');
    getSummary(productId)
      .then((data) => { if (active) setSummary(data); })
      .catch((e) => setError(e.message || 'Failed to load dashboard'));
    return () => { active = false; };
  }, [productId, refreshKey]);

  const pieData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        label: 'Sentiment',
        data: [summary.sentimentCounts.positive, summary.sentimentCounts.negative, summary.sentimentCounts.neutral],
        backgroundColor: ['#22c55e', '#ef4444', '#9ca3af'],
      },
    ],
  };

  const barData = {
    labels: ['Comfort', 'Durability', 'Appearance'],
    datasets: [
      {
        label: 'Theme Mentions',
        data: [summary.themeCounts.Comfort, summary.themeCounts.Durability, summary.themeCounts.Appearance],
        backgroundColor: ['#3b82f6', '#f59e0b', '#8b5cf6'],
      },
    ],
  };

  return (
    <div className="card">
      <h2>Sentiment Dashboard</h2>
      {error && <p className="error">{error}</p>}
      <div className="charts">
        <div className="chart"><Pie data={pieData} /></div>
        <div className="chart"><Bar data={barData} /></div>
      </div>
      <p className="muted">Total feedback: {summary.total}</p>
    </div>
  );
}