// Local "Smart Campus Assistant" engine.
//
// IMPORTANT: This is NOT a real AI / language model. It is a simple
// keyword-matching function that searches the FAQ knowledge base for
// the best match to the user's message. No external API is called,
// and no API key is used - this keeps the frontend prototype secure
// (there is nowhere safe to store a secret key in pure React code).

import faqs from "../data/faqs.js";

const GREETING_KEYWORDS = ["hi", "hello", "hey", "good morning", "good evening"];
const THANKS_KEYWORDS = ["thank", "thanks", "thank you"];

function normalize(text) {
  return text.toLowerCase().trim();
}

// Score each FAQ entry by counting how many of its keywords
// (or words from its question) appear in the user's message.
function scoreFaq(faq, message) {
  let score = 0;

  faq.keywords.forEach((keyword) => {
    if (message.includes(keyword.toLowerCase())) {
      score += 2; // keyword matches are strong signals
    }
  });

  const questionWords = faq.question
    .toLowerCase()
    .replace(/[?]/g, "")
    .split(" ")
    .filter((w) => w.length > 3); // ignore short filler words

  questionWords.forEach((word) => {
    if (message.includes(word)) {
      score += 1;
    }
  });

  return score;
}

export function getAssistantReply(userMessage) {
  const message = normalize(userMessage);

  if (!message) {
    return {
      text: "Please type a question and I'll try to help!",
      suggestions: [],
    };
  }

  if (GREETING_KEYWORDS.some((g) => message.includes(g))) {
    return {
      text: "Hello! I'm your Smart Campus Assistant. Ask me about facilities, complaints, events, or FAQs.",
      suggestions: [
        "Where is the library?",
        "How do I submit a complaint?",
        "What events are happening?",
      ],
    };
  }

  if (THANKS_KEYWORDS.some((t) => message.includes(t))) {
    return {
      text: "You're welcome! Let me know if you need anything else.",
      suggestions: [],
    };
  }

  // Score every FAQ and pick the best match
  const scored = faqs
    .map((faq) => ({ faq, score: scoreFaq(faq, message) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return {
      text: scored[0].faq.answer,
      suggestions: [],
    };
  }

  // No match found - fall back gracefully
  return {
    text: "I'm not totally sure about that one yet. Here are some things I can help with:",
    suggestions: [
      "Where is the library?",
      "How do I submit a complaint?",
      "How do I register for an event?",
      "Where is the placement cell?",
    ],
  };
}