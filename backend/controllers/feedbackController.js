const Feedback = require('../models/Feedback');
const { analyzeSentiment } = require('../utils/sentiment');
const { detectThemes, countThemeOccurrences } = require('../utils/themes');

// Submit feedback
async function submitFeedback(req, res) {
  try {
    const { productId, rating, reviewText } = req.body;
    if (!productId || !rating || !reviewText) {
      return res.status(400).json({ message: 'productId, rating, reviewText required' });
    }

    const { sentiment } = analyzeSentiment(reviewText);
    const themes = detectThemes(reviewText);

    const feedback = await Feedback.create({ productId, rating, reviewText, sentiment, themes });
    res.status(201).json(feedback);
  } catch (err) {
    console.error('submitFeedback error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

// Fetch all feedback for a product
async function getFeedbackByProduct(req, res) {
  try {
    const { productId } = req.params;
    const feedback = await Feedback.find({ productId }).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (err) {
    console.error('getFeedbackByProduct error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

// Summary for dashboards
async function getSummary(req, res) {
  try {
    const { productId } = req.params;
    const feedback = await Feedback.find({ productId });
    const sentimentCounts = { positive: 0, negative: 0, neutral: 0 };
    feedback.forEach((f) => {
      sentimentCounts[f.sentiment] += 1;
    });
    const themeCounts = countThemeOccurrences(feedback);
    res.json({ sentimentCounts, themeCounts, total: feedback.length });
  } catch (err) {
    console.error('getSummary error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

// Insight generator
async function getInsights(req, res) {
  try {
    const { productId } = req.params;
    const feedback = await Feedback.find({ productId });
    const sentimentCounts = { positive: 0, negative: 0, neutral: 0 };
    feedback.forEach((f) => { sentimentCounts[f.sentiment] += 1; });
    const themeCounts = countThemeOccurrences(feedback);

    const insights = [];
    if (themeCounts.Durability > 0 && sentimentCounts.negative >= sentimentCounts.positive) {
      insights.push('Improve durability: many reviews mention breaks or fragility.');
    }
    if (themeCounts.Comfort > themeCounts.Appearance) {
      insights.push('Consider lighter, more comfortable designs based on reviews.');
    }
    if (sentimentCounts.positive > sentimentCounts.negative) {
      insights.push('Overall sentiment leans positive. Double down on what customers love.');
    }
    if (themeCounts.Appearance > 0 && sentimentCounts.negative > sentimentCounts.positive) {
      insights.push('Enhance appearance and finish; customers report dullness or poor design.');
    }
    if (insights.length === 0) {
      insights.push('Collect more feedback to generate stronger insights.');
    }

    res.json({ sentimentCounts, themeCounts, insights });
  } catch (err) {
    console.error('getInsights error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  submitFeedback,
  getFeedbackByProduct,
  getSummary,
  getInsights,
};