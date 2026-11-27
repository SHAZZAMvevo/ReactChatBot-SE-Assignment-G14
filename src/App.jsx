
import { useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState("home");
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");

  // question pool
  const questions = [
    "Tell me about Marco's early life",
    "What are some of Marco's major achievements?",
    "Show me a recipe",
  ];

  // responses for the questions
  const responses = {
    "Tell me about Marco's early life":
      "Marco Pierre White was born in Leeds, England, in 1961. He developed an interest in cooking at a young age.",

    "What are some of Marco's major achievements?":
      "Marco became the youngest chef to achieve three Michelin stars at the age of 33.",

    "Show me a recipe":
      "Let's explore a recipe inspired by Marco Pierre White. What would you like to cook?"
  };

  // chatbot functions

  function openChat(topic) {
    setSelectedTopic(topic);
    setMessages([
      {
        sender: "bot",
        text: "Welcome! What would you like to know about " + topic + "?"
      }
    ]);
    setPage("chat");
  }

  // handle question function
  function handleQuestion(question) {
    setMessages((previous) => [
      ...previous,
      { sender: "user", text: question },
      {
        sender: "bot",
        text: responses[question] ||
          "I can help you explore Marco's life, career and recipes."
      }
    ]);
  }

  // send message function
  function sendMessage(event) {
    event.preventDefault();

    if (userInput.trim() === "") {
      return;
    }

    handleQuestion(userInput);
    setUserInput("");
  }

  // restart chat function
  function restartChat() {
    setMessages([
      {
        sender: "bot",
        text: "Welcome back! What would you like to know about Marco Pierre White?"
      }
    ]);
  }

  return (
    <div className="app">

      <header className="header">
        <h1>Marco Pierre White</h1>
        <p>An interactive experience</p>
      </header>

      {page === "home" ? (

        <main className="welcome">
          <h2>Welcome to the Marco Pierre White Experience</h2>

          <p>
            Explore the life, career, and recipes of the legendary chef.
          </p>

          <div className="decorative-divider">
          <svg
            className="chef-hat"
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

            <button onClick={() => openChat("Marco's life and career")}>
              Get to know Marco
            </button>

            <button onClick={() => openChat("Marco's Recipes")}>
              Explore Marco's Recipes
            </button>

          </div>
        </main>

      ) : (

        <main className="chat-page">

          <button onClick={() => setPage("home")}>
            Back to Home
          </button>
          <h1 />
          <h2>{selectedTopic}</h2>

          <div className="chat-window">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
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
              type="text"
              value={userInput}
              onChange={(event) => setUserInput(event.target.value)}
              placeholder="Ask Marco a question here..."
            />

            <button type="submit">Send</button>
          </form>

          <button onClick={restartChat}>
            Restart Conversation
          </button>

        </main>

      )}

    </div>
  );
}

export default App;
