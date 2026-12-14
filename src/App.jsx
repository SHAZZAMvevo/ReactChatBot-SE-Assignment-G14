import { Routes, Route, NavLink } from "react-router-dom";

import Splash from "./pages/splash";
import Chatbot from "./pages/chatbot";
import RecipeCoverPage from "./pages/recipecoverpage";
import CookbookSpread from "./pages/cookbookspread";
import Recipes from "./pages/recipes";


/* ========================================
   navigation link styling
======================================== */

// changes the appearance of links depending on which page is active
const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});


/* ========================================
   main app component
======================================== */

function App() {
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
            />

            <button type="submit">Send</button>
          </form>

        </main>

      )}

    </div>
  );
}

export default App;