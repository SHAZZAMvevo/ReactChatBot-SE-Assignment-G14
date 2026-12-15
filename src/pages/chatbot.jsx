/* ========================================
    chatbot page
======================================== */

import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom';
import '../App.css'


function Chatbot() {
    
    const navigate = useNavigate();
    const location = useLocation();
    const topic = location.state?.topic || "Anthony Bourdain";
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState("");
    const [selectedTopic, setSelectedTopic] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const chatWindowRef = useRef(null);
    const bottomRef = useRef(null);
    const [isSending, setIsSending] = useState(false);
    const sendingLock = useRef(false);

    useEffect(() => {
    const chatWindow = chatWindowRef.current;

    if (chatWindow) {
        chatWindow.scrollTo({
        top: chatWindow.scrollHeight,
        behavior: "smooth"
        });
    }
    }, [messages, isThinking]);

    useEffect(() => {
    setSelectedTopic(topic);

    setMessages([
        {
            sender: "bot",
            text: "Welcome! What would you like to know about " + topic + "?",
            time: new Date()
        }
    ]);
    }, [topic]);

    /* ========================================
        question pool and responses for the chatbot
    ======================================== */

    const questions = [
        "What are some of your achievements?",
        "Tell me about your early life",
        "Let's explore some of your recipes!",
        "Give me a quote."
    ];


    /* ========================================
        chatbot functions
    ======================================== */

    async function handleQuestion(question) {
        if (sendingLock.current) return;

        sendingLock.current = true;
        setIsSending(true);

        setMessages((previous) => [
        ...previous,
        {
            sender: "user",
            text: question,
            time: new Date()
        }
        ]);

        setIsThinking(true);

        //backend API call to fetch the chatbot response
        try {
        const response = await fetch("http://localhost:5001/api/chatbot", {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: question })
        });

        if (!response.ok) {
            throw new Error("Failed to get a response from the backend.");
        }

        const data = await response.json();

        await new Promise(resolve => setTimeout(resolve, 1500));

        setMessages((previous) => [
            ...previous,
            {
                sender: "bot",
                text: data.reply,
                time: new Date()
            }
        ]);

        } catch (error) {
        console.error("Chatbot error:", error);

        setMessages((previous) => [
            ...previous,
            {
            sender: "bot",
            text: "Sorry, I couldn't connect to the chatbot. Please try again.",
            time: new Date()
            }
        ]);

        } finally {
        setIsThinking(false);

        setTimeout(() => {
            sendingLock.current = false;
            setIsSending(false);
        }, 1000);
        }
    }


    function sendMessage(event) {
        event.preventDefault();

        const question = userInput.trim();

        if (question === "" || isSending) {
        return;
        }

        handleQuestion(question);
        setUserInput("");
    }

    // restarts chat interface
    function restartChat() {
        setMessages([
        {
            sender: "bot",
            text: "Welcome back! What would you like to know about " + selectedTopic + "?",
            time: new Date()
        }
        ]);
    }
    /* ========================================
        chat page
    ======================================== */

    return(
        <main className="chat-page">

          <div className="chat-navigation">

            <button onClick={() => navigate('/')}>
              Back to Home
            </button>

            <button onClick={restartChat}>
              Restart Conversation
            </button>

          </div>

          <div className="chat-profile-header">

            <div className="chat-profile-avatar">
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 13a4 4 0 1 1 2-7.5A5 5 0 0 1 18 8a3 3 0 0 1 0 6H6Z" />
                <path d="M6 14v4h12v-4" />
                <path d="M6 18h12" />
              </svg>
            </div>

            <div className="chat-profile-info">
              <h2>Anthony Bourdain</h2>
            </div>

          </div>

          <div
            className="chat-window"
            ref={chatWindowRef}
            role="log"
            aria-label="conversation with Anthony Bourdain"
            aria-relevant="additions"
          >

            {messages.map((message, index) => (
              <article
                key={index}
                className={`message ${message.sender}`}
              >
                <strong className="message-sender">

                  {message.sender === "bot" && (
                    <span className="bot-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 13a4 4 0 1 1 2-7.5A5 5 0 0 1 18 8a3 3 0 0 1 0 6H6Z" />
                        <path d="M6 14v4h12v-4" />
                        <path d="M6 18h12" />
                      </svg>
                    </span>
                  )}

                  {message.sender === "bot" ? " Anthony Bourdain" : "You"}

                </strong>

                <p>{message.text}</p>

                <time
                  className="message-time"
                  dateTime={message.time.toISOString()}
                >
                  {message.time.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </time>

              </article>
            ))}

            {isThinking && (
              <div
                className="message bot typing-indicator"
                role="status"
                aria-label="Anthony is thinking"
              >
                <span aria-hidden="true"> </span>
                <span aria-hidden="true"> </span>
                <span aria-hidden="true"> </span>

                <span className="visually-hidden">
                  Anthony is thinking...
                </span>
              </div>
            )}

            <div ref={bottomRef}></div>

          </div>

          <p className="suggested-heading">EXPLORE A TOPIC</p>
          <div className="options">

            {questions.map((question) => (
              <button
                key={question}
                onClick={() => handleQuestion(question)}
                disabled={isSending}
              >
                {question}
              </button>
            ))}

          </div>

          <form onSubmit={sendMessage}>

            <input
              id="chat-input"
              type="text"
              value={userInput}
              onChange={(event) => setUserInput(event.target.value)}
              placeholder="Ask Anthony a question here..."
              maxLength={300}
            />

            <button
              type="button"
              className="clear-input"
              onClick={() => setUserInput("")}
              disabled={userInput === ""}
            >
              Clear
            </button>

            <button
              type="submit"
              disabled={isSending || userInput.trim() === ""}
            >
              Send
            </button>

          </form>

          <p className="character-count">
            {userInput.length}/300 characters
          </p>

        </main>
    );
}

export default Chatbot;