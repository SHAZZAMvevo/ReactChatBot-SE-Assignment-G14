
import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState("home"); // state to track the current page (home or chat)
  const [messages, setMessages] = useState([]); // state to track the messages in the chat
  const [userInput, setUserInput] = useState(""); // state to track the user's input
  const [selectedTopic, setSelectedTopic] = useState(""); // state to track the selected topic
  const [isThinking, setIsThinking] = useState(false); // state to track if the chatbot is thinking
  const chatWindowRef = useRef(null); // ref to the chat window for scrolling
  const bottomRef = useRef(null); // ref to scroll to the bottom of the chat window
  const [isSending, setIsSending] = useState(false); // state to track if a message is being sent
  const sendingLock = useRef(false); // lock to prevent multiple messages being sent at once

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  } , [messages, isThinking]);

  // question pool
  const questions = [
    "What are some of his achievements?",
    "Tell me about Anthony's early life",
    "Let's explore some of his recipes!",
  ];

  // responses for the questions
  const responses = {
    "Tell me about Anthony's early life":
      "Anthony Bourdain was born on June 25th, 1956 in Manhattan. He developed an interest in cooking at a young age from a holiday in France.",

    "What are some of Anthony's major achievements?":
      "Anthony became renowned for his transparent view of the culinary world, and his disdain for the commercialisation of cookings.",

    "Show me a recipe":
      "Let's explore a recipe inspired by Anthony Bourdain's travels. What would you like to cook?"
  };

  // chatbot functions

  function openChat(topic) {
    setSelectedTopic(topic);
    setMessages([
      {
        sender: "bot",
        text: "Welcome! What would you like to know about " + topic + "?",
        time: new Date()
      }
    ]);
    setPage("chat");
  }

  // handle question function
  function handleQuestion(question) {

    if (sendingLock.current) return; // prevent sending multiple messages at once

    sendingLock.current = true;
    setIsSending(true);

    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: question,
        time: new Date()
       },
    ]);

    setIsThinking(true);

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          sender: "bot",
          text: responses[question] || "I can help you explore Anthony's life, career and recipes.",
          time: new Date()
        }
      ]);

      setIsThinking(false);

      setTimeout(() => {
        sendingLock.current = false;
        setIsSending(false);
      }, 2000); // unlock after 2 seconds to allow for the bot's response
    } , 1500); 
  }

  // send message function
  function sendMessage(event) {
    event.preventDefault();

    const question = userInput.trim();

    if (question === "" || isSending) {
      return; // prevent sending empty messages or sending while already sending
    }

    handleQuestion(question);
    setUserInput(""); // clear the input field after sending
  }

  // restart chat function
  function restartChat() {
    setMessages([
      {
        sender: "bot",
        text: "Welcome back! What would you like to know about Anthony Bourdain?",
        time: new Date()
      }
    ]);
  }

  //main page
  return (
    <div className="app">

      <header className="header">
        <h1>Anthony Bourdain</h1>
        <p>An interactive experience</p>
      </header>

      {page === "home" ? (

        <main className="welcome">
          <h2>Welcome to the Anthony Bourdain Experience</h2>

          <p>
            Explore the life, career, and recipes of the legendary Chef and Writer.
          </p>

          <div className="decorative-divider">
          <svg
            className="chef-hat"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            width="38"
            height="38"
            fill="none"
            stroke="#737B4C"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 13.87A4 4 0 0 1 6.34 6.5a6 6 0 0 1 11.32 0A4 4 0 0 1 18 13.87V21H6Z" />
            <path d="M6 17h12" />
          </svg>
          </div>

          <p>What would you like to explore?</p>

          <div className="options">

            <button onClick={() => openChat("Anthony's life and career")}>
              Get to know Anthony
            </button>

            <button onClick={() => openChat("Anthony's Favourite Recipes")}>
              Explore Anthony's Recipes
            </button>

          </div>
        </main>

      ) : (

        <main className="chat-page">

          <div className="chat-navigation">
            <button onClick={() => setPage("home")}>
              Back to Home
            </button>

            <button onClick={restartChat}>
              Restart Conversation
            </button>
          </div>

          <h2>{selectedTopic}</h2>

          <div 
            className="chat-window"
            ref={chatWindowRef}
            role="log"
            aria-label="conversation with Anthony Bourdain"
            aria-relevant="additions"
          >
              
            {messages.map((message, index) => (
              <article key={index} className={`message ${message.sender}`}>
                <strong>
                  {message.sender === "bot" ? "Anthony Bourdain" : "You"}
                </strong>

                <p>{message.text}</p>

                <time className="message-time" dateTime={message.time.toISOString()}>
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
        

          <div className="options">
            {questions.map((question) => (
              <button
                key={question}
                onClick={() => handleQuestion(question)}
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
              maxLength={300} // limit the input length to 300 characters
            />

            <button
            type="button"
            className="clear-input"
            onClick={() => setUserInput("")}
            disabled={userInput === ""} // disable the button if input is empty
            >
              Clear
            </button>

            <button 
              type="submit" 
              disabled={isSending || userInput.trim() === ""} // disable the button if sending or input is empty
              >
                Send
              </button>
          </form>

            <p className="character-count">
              {userInput.length}/300 characters
            </p>

        </main>

      )}

    </div>
  );
}

export default App;
