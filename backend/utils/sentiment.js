// Rule-based Sentiment Analysis

const POSITIVE_WORDS = [
  'shiny',
  'sparkly',
  'elegant',
  'comfortable',
  'premium',
  'beautiful',
  'fit',
  'light',
  'lightweight',
  'strong',
  'sturdy',
  'polish',
  'polished',
  'design',
  'durable',
  'quality',
  'value',
  'worth',
  'excellent',
  'great',
  'love',
  'well-made',
];

const NEGATIVE_WORDS = [
  'tarnish',
  'tarnished',
  'dull',
  'broke',
  'broken',
  'uncomfortable',
  'heavy',
  'fragile',
  'cheap',
  'rust',
  'rusted',
  'scratch',
  'scratched',
  'poor',
  'bent',
  'disappointed',
  'expensive',
];

// Support simple multi-word phrases
const POSITIVE_PHRASES = [
  'worth the price',
  'good value',
  'great value',
  'high quality',
  'fits well',
  'comfortable fit',
];

const NEGATIVE_PHRASES = [
  'not worth the price',
  'poor quality',
  'bad quality',
  'too expensive',
  'fell apart',
  'does not fit',
  "doesn't fit",
];

function normalize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function analyzeSentiment(reviewText) {
  const tokens = normalize(reviewText);
  const normalizedText = tokens.join(' ');
  let positive = 0;
  let negative = 0;

  tokens.forEach((t) => {
    if (POSITIVE_WORDS.includes(t)) positive += 1;
    if (NEGATIVE_WORDS.includes(t)) negative += 1;
  });

  POSITIVE_PHRASES.forEach((p) => {
    if (normalizedText.includes(p)) positive += 2; // phrases weigh a bit more
  });
  NEGATIVE_PHRASES.forEach((p) => {
    if (normalizedText.includes(p)) negative += 2;
  });

  let sentiment = 'neutral';
  if (positive > negative) sentiment = 'positive';
  else if (negative > positive) sentiment = 'negative';

  return { sentiment, positive, negative };
}

module.exports = { analyzeSentiment, POSITIVE_WORDS, NEGATIVE_WORDS };