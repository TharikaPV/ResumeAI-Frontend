import { useEffect, useRef, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "./Chat.css";

function Chat() {

  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  const handleSend = async () => {

    if (!query.trim() || loading) {
      return;
    }

    const userMessage = query.trim();

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: "user",
        content: userMessage
      }
    ]);

    setQuery("");
    setError("");
    setLoading(true);

    try {

      const response = await api.post("/chat/", {
        query: userMessage
      });

      console.log("CHAT RESPONSE:", response.data);

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          content: response.data.response
        }
      ]);

    } catch (error) {

      console.error("CHAT ERROR:", error);

      setError(
        error.response?.data?.detail ||
        "Unable to get response from AI."
      );

    } finally {

      setLoading(false);

    }
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }

  };

  return (
    <>
      <Navbar />

      <div className="chat-page">

        <div className="chat-header">

          <h1>AI Resume Assistant</h1>

          <p>
            Ask questions about your uploaded resume.
          </p>

        </div>


        <div className="chat-container">

          <div className="chat-messages">

            {messages.length === 0 && (

              <div className="chat-welcome">
                  <div className="chat-welcome-icon">
                    🤖
                  </div>

                  <h2>👋 Welcome to Resume AI</h2>

                  <p>
                    Ask me anything about your resume.
                  </p>

                <div className="suggested-questions">

                  <button
                    onClick={() =>
                      setQuery("What projects have I worked on?")
                    }
                  >
                    What projects have I worked on?
                  </button>

                  <button
                    onClick={() =>
                      setQuery("What are my technical skills?")
                    }
                  >
                    What are my technical skills?
                  </button>

                  <button
                    onClick={() =>
                      setQuery("Give me a brief summary of my resume")
                    }
                  >
                    Give me a brief resume summary
                  </button>

                </div>

              </div>

            )}


            {messages.map((message, index) => (

              <div
                key={index}
                className={`chat-message ${
                  message.role === "user"
                    ? "user-message"
                    : "ai-message"
                }`}
              >

                <div className="message-label">

                  {message.role === "user"
                    ? "You"
                    : "AI Assistant"}

                </div>

                <div className="message-content">
                  {message.content}
                </div>

              </div>

            ))}


            {loading && (

              <div className="chat-message ai-message">

                <div className="message-label">
                  AI Assistant
                </div>

                <div className="message-content typing">
                  AI is thinking...
                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </div>


          {error && (

            <div className="chat-error">
              {error}
            </div>

          )}


          <div className="chat-input-area">

            <textarea
              rows="3"
              placeholder="Ask something about your resume..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              onClick={handleSend}
              disabled={loading || !query.trim()}
            >
              {loading ? "Sending..." : "Send"}
            </button>

          </div>

          <p className="chat-hint">
            Press Enter to send • Shift + Enter for a new line
          </p>

        </div>

      </div>
    </>
  );
}

export default Chat;