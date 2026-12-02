import { useState, useRef, useEffect } from "react";
import { askGemini } from "../utils/geminiAssistant.js";
import Card from "../components/Card.jsx";

const SUGGESTED_QUESTIONS = [
  "Where is the Central Library and what are the timings?",
  "How do I submit a hostel or maintenance complaint?",
  "What upcoming events and hackathons are scheduled?",
  "Where is the Placement Cell and how do I contact them?",
  "Give me directions from the Main Gate to the Innovation Lab.",
  "What facilities are available at the Medical Centre?",
  "How does the complaint resolution process work?",
];

const INITIAL_MESSAGE = {
  sender: "assistant",
  text: "Hello! I am your AI Smart Campus Assistant, powered by Google Gemini. Ask me anything about campus buildings, navigation directions, facility hours, events, announcements, complaints, or student services.",
  time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  isAi: true,
};

function Assistant() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to the newest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg = {
      sender: "user",
      text: trimmed,
      time: userTime,
    };

    // Update messages with user query
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await askGemini(messages, trimmed);
      const assistantTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const assistantMsg = {
        sender: "assistant",
        text: response.text,
        suggestions: response.suggestions,
        isAi: response.isAi,
        modelUsed: response.modelUsed,
        time: assistantTime,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Failed to generate response:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: "I'm having a little trouble connecting right now. Please check your network or try asking again.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearChat = () => {
    setMessages([INITIAL_MESSAGE]);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div>
      <div className="page-header assistant-header">
        <div>
          <div className="assistant-title-row">
            <h1>Smart Campus Assistant</h1>
            <span className="ai-badge ai-badge-online">
              <span className="status-dot"></span> Powered by Google Gemini AI
            </span>
          </div>
          <p>
            Get real-time intelligent assistance on campus facilities, directions, complaints, upcoming events, and official university procedures.
          </p>
        </div>
        <div className="assistant-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleClearChat}
            title="Clear chat history"
          >
            Clear Chat
          </button>
        </div>
      </div>

      <Card className="chat-card">
        <div className="chat-window" ref={scrollRef}>
          {messages.map((msg, index) => (
            <div key={index} className={`chat-bubble-row ${msg.sender}`}>
              <div className={`chat-bubble ${msg.sender}`}>
                <div className="chat-bubble-header">
                  <span className="chat-bubble-author">
                    {msg.sender === "user" ? "You" : "Campus Assistant"}
                  </span>
                  {msg.time && <span className="chat-bubble-time">{msg.time}</span>}
                </div>

                <div className="chat-bubble-body">
                  {msg.text.split("\n").map((line, i) => (
                    <p key={i} style={{ margin: line ? "0 0 6px 0" : "0", whiteSpace: "pre-wrap" }}>
                      {line}
                    </p>
                  ))}
                </div>

                {msg.sender === "assistant" && (
                  <div className="chat-bubble-footer">
                    <button
                      type="button"
                      className="chat-copy-btn"
                      onClick={() => handleCopy(msg.text, index)}
                      title="Copy response"
                    >
                      {copiedIndex === index ? "Copied!" : "Copy"}
                    </button>
                    {msg.modelUsed && (
                      <span className="chat-model-tag">{msg.modelUsed}</span>
                    )}
                  </div>
                )}

                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="chat-suggestions">
                    {msg.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className="chip"
                        onClick={() => sendMessage(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="chat-bubble-row assistant">
              <div className="chat-bubble assistant typing-bubble">
                <div className="chat-bubble-header">
                  <span className="chat-bubble-author">Campus Assistant</span>
                </div>
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="chat-input-row">
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Ask anything about campus, directions, events, facilities..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            className="btn btn-primary chat-send-btn"
            disabled={isLoading || !input.trim()}
          >
            {isLoading ? "Thinking..." : "Send"}
          </button>
        </form>
      </Card>

      <Card title="Suggested Questions" className="suggested-questions-card">
        <p className="suggested-intro">
          Click any question to ask the Gemini Assistant instantly:
        </p>
        <div className="chat-suggestions">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              className="chip chip-action"
              onClick={() => sendMessage(q)}
              disabled={isLoading}
            >
              {q}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default Assistant;