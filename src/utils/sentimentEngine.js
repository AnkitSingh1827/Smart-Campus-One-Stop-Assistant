// Basic prototype sentiment analysis.
//
// IMPORTANT: This is NOT a machine-learning sentiment model. It is a
// simple keyword-counting function used only to demonstrate the idea
// of feedback sentiment classification for this Customer Experience
// project. It will misclassify sarcasm, negation ("not good"), and
// nuanced language - a real system would use a trained ML/NLP model.

const POSITIVE_KEYWORDS = [
  "good",
  "excellent",
  "helpful",
  "fast",
  "easy",
  "great",
  "satisfied",
  "amazing",
  "clean",
  "friendly",
  "quick",
  "love",
  "nice",
];

const NEGATIVE_KEYWORDS = [
  "bad",
  "slow",
  "poor",
  "difficult",
  "problem",
  "unsatisfied",
  "worst",
  "dirty",
  "rude",
  "broken",
  "delay",
  "issue",
  "terrible",
];

export function analyzeSentiment(text) {
  const message = text.toLowerCase();

  let positiveScore = 0;
  let negativeScore = 0;

  POSITIVE_KEYWORDS.forEach((word) => {
    if (message.includes(word)) positiveScore += 1;
  });

  NEGATIVE_KEYWORDS.forEach((word) => {
    if (message.includes(word)) negativeScore += 1;
  });

  if (positiveScore === 0 && negativeScore === 0) return "Neutral";
  if (positiveScore > negativeScore) return "Positive";
  if (negativeScore > positiveScore) return "Negative";
  return "Neutral"; // tie
}