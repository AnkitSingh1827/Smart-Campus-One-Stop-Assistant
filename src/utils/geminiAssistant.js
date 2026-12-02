import faqs from "../data/faqs.js";
import facilities from "../data/facilities.js";
import campusData from "../data/campusData.js";
import events from "../data/events.js";
import announcements from "../data/announcements.js";
import { getAssistantReply as getLocalReply } from "./assistantEngine.js";

// Read the API key only from the Vite environment. Never hard-code credentials
// in source or commit a local .env file.
const GEMINI_API_KEY =
  typeof import.meta !== "undefined" &&
  import.meta.env &&
  import.meta.env.VITE_GEMINI_API_KEY
    ? import.meta.env.VITE_GEMINI_API_KEY
    : "";

// List of supported Gemini models in priority order
const MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.5-flash-lite",
];

// Compile rich knowledge base context about the Smart Campus
function buildCampusKnowledge() {
  const facilityList = facilities
    .map(
      (f) =>
        `- ${f.name} (${f.category}): Located at ${f.location}. Hours: ${f.hours}. Contact: ${f.contact}. Services: ${f.services.join(
          ", "
        )}. Info: ${f.description}`
    )
    .join("\n");

  const navigationList = campusData
    .map((c) => `- ${c.name}: Directions: ${c.directions}`)
    .join("\n");

  const eventList = events
    .map(
      (e) =>
        `- ${e.name} (${e.category}): on ${e.date} at ${e.time} in ${e.location}. Organizer: ${e.organizer}. Description: ${e.description}`
    )
    .join("\n");

  const announcementList = announcements
    .map(
      (a) =>
        `- [${a.priority} Priority] ${a.title} (${a.category}, ${a.date}): ${a.description}`
    )
    .join("\n");

  const faqList = faqs
    .map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`)
    .join("\n\n");

  return `
You are the official Smart Campus Assistant AI, powered by Google Gemini.
Your role is to help university students, faculty, staff, and visitors with campus navigation, facilities, complaints, events, announcements, feedback, and academic guidance.

CAMPUS FACILITIES & LOCATIONS:
${facilityList}

CAMPUS NAVIGATION & DIRECTIONS (All starting from Main Gate):
${navigationList}

UPCOMING CAMPUS EVENTS:
${eventList}

RECENT CAMPUS ANNOUNCEMENTS:
${announcementList}

FREQUENTLY ASKED QUESTIONS & PROCEDURES:
${faqList}

COMPLAINT PROCEDURES:
- Students and staff can submit complaints via the 'Complaints' tab by clicking '+ New Complaint'.
- Categories available: Hostel Issue, Academic, Facility, IT/Lab, Cleanliness, Food/Canteen, Security, Other.
- Complaints receive an ID (e.g. CMP-1004) and follow statuses: Submitted -> Under Review -> Assigned -> In Progress -> Resolved -> Closed.

GUIDELINES FOR YOUR ANSWERS:
1. Be polite, friendly, helpful, concise, and accurate to the campus information provided.
2. Provide step-by-step directions when asked for navigation or locations.
3. If an answer involves campus portal actions (like submitting complaints, registering for events, or giving feedback), direct the user to the relevant page in the portal.
4. If asked something general or outside campus, answer politely while offering to help with campus needs.
5. Format important details with clean bullet points or bold text where appropriate for readability.
`;
}

/**
 * Send message history to Gemini API with fallback across models and local engine fallback.
 * @param {Array<{sender: 'user'|'assistant', text: string}>} chatHistory
 * @param {string} userMessage
 * @returns {Promise<{text: string, isAi: boolean, modelUsed?: string, error?: string}>}
 */
export async function askGemini(chatHistory, userMessage) {
  const systemInstruction = buildCampusKnowledge();

  if (!GEMINI_API_KEY.trim()) {
    console.info("Gemini API key is not configured; using the local fallback assistant engine.");
    const localReply = getLocalReply(userMessage);
    return {
      text: localReply.text,
      suggestions: localReply.suggestions,
      isAi: false,
      modelUsed: "Local Knowledge Engine",
    };
  }

  // Prepare Gemini message payload
  const contents = [
    {
      role: "user",
      parts: [
        {
          text: `SYSTEM INSTRUCTIONS & CAMPUS CONTEXT:\n${systemInstruction}\n\nPlease acknowledge and assist the user according to this context.`,
        },
      ],
    },
    {
      role: "model",
      parts: [
        {
          text: "Understood! I am the Smart Campus Assistant, ready to assist students, staff, and visitors with campus facilities, navigation, events, complaints, and general inquiries.",
        },
      ],
    },
  ];

  // Append previous turns (up to last 6 messages to keep context focused)
  const recentHistory = chatHistory.slice(-6);
  for (const msg of recentHistory) {
    if (msg.sender === "user") {
      contents.push({
        role: "user",
        parts: [{ text: msg.text }],
      });
    } else if (msg.sender === "assistant" && msg.text) {
      contents.push({
        role: "model",
        parts: [{ text: msg.text }],
      });
    }
  }

  // Add the current user message
  contents.push({
    role: "user",
    parts: [{ text: userMessage }],
  });

  // Try calling Gemini models in order
  for (const model of MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 800,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.warn(`Gemini model ${model} failed (${response.status}):`, errorData);
        continue; // Try next model
      }

      const data = await response.json();
      const candidate = data.candidates?.[0];
      const replyText = candidate?.content?.parts?.[0]?.text;

      if (replyText && replyText.trim()) {
        return {
          text: replyText.trim(),
          isAi: true,
          modelUsed: model,
        };
      }
    } catch (err) {
      console.warn(`Error querying Gemini with model ${model}:`, err);
    }
  }

  // If Gemini API fails or is unavailable, seamlessly fallback to local engine
  console.info("Using local fallback assistant engine...");
  const localReply = getLocalReply(userMessage);
  return {
    text: localReply.text,
    suggestions: localReply.suggestions,
    isAi: false,
    modelUsed: "Local Knowledge Engine",
  };
}
