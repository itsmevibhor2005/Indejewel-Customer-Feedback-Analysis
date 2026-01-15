const mongoose = require('mongoose');

const FeedbackSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, index: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewText: { type: String, required: true },
    sentiment: { type: String, enum: ['positive', 'negative', 'neutral'], required: true },
    themes: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', FeedbackSchema);