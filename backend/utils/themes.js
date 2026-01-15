// Theme detection per assignment
// Comfort → light, heavy, fit, wearable
// Durability → broke, strong, quality, fragile
// Appearance → shiny, dull, design, polish

const THEMES = {
  Comfort: ['light', 'heavy', 'fit', 'wearable', 'comfortable', 'uncomfortable'],
  Durability: ['broke', 'strong', 'quality', 'fragile', 'sturdy'],
  Appearance: ['shiny', 'dull', 'design', 'polish', 'elegant', 'beautiful'],
};

function normalize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function detectThemes(reviewText) {
  const tokens = normalize(reviewText);
  const present = new Set();

  for (const [theme, words] of Object.entries(THEMES)) {
    const found = words.some((w) => tokens.includes(w));
    if (found) present.add(theme);
  }
  return Array.from(present);
}

function countThemeOccurrences(feedbackList) {
  const counts = { Comfort: 0, Durability: 0, Appearance: 0 };
  feedbackList.forEach((f) => {
    (f.themes || []).forEach((t) => {
      if (counts[t] !== undefined) counts[t] += 1;
    });
  });
  return counts;
}

module.exports = { THEMES, detectThemes, countThemeOccurrences };