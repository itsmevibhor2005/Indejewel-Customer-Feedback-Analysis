const express = require('express');
const {
  submitFeedback,
  getFeedbackByProduct,
  getSummary,
  getInsights,
} = require('../controllers/feedbackController');

const router = express.Router();

router.post('/feedback', submitFeedback);
router.get('/feedback/:productId', getFeedbackByProduct);
router.get('/summary/:productId', getSummary);
router.get('/insights/:productId', getInsights);

module.exports = router;