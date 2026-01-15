import { useState } from 'react';
import { submitFeedback } from '../services/api';

export default function FeedbackForm({ productId, onSubmitted }) {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await submitFeedback({ productId, rating: Number(rating), reviewText });
      setReviewText('');
      setRating(5);
      setSuccess('Thanks! Your feedback was submitted.');
      onSubmitted?.();
    } catch (err) {
      setError(err.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Rating (1–5)
          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[1,2,3,4,5].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>

        <label>
          Review
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Share what you liked or what could be better..."
            rows={4}
          />
          <small className="muted">Mention keywords like shiny, elegant, broke, heavy to affect sentiment & themes.</small>
        </label>

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={loading || !reviewText.trim()}>
          {loading ? 'Submitting...' : 'Submit'}
          </button>
          <button type="button" className="secondary" onClick={() => setReviewText('')} disabled={loading}>Clear</button>
        </div>
      </form>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}