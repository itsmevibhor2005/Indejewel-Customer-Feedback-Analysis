const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export async function submitFeedback({ productId, rating, reviewText }) {
  const res = await fetch(`${BASE_URL}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, rating, reviewText })
  });
  if (!res.ok) throw new Error('Failed to submit feedback');
  return res.json();
}

export async function getSummary(productId) {
  const res = await fetch(`${BASE_URL}/summary/${productId}`);
  if (!res.ok) throw new Error('Failed to load summary');
  return res.json();
}

export async function getInsights(productId) {
  const res = await fetch(`${BASE_URL}/insights/${productId}`);
  if (!res.ok) throw new Error('Failed to load insights');
  return res.json();
}