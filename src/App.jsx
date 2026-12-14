
import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(0);

  const recipes = [
    {
      title: "Beef Bourguignon",
      category: "French Cuisine",
      page: 3,
      description: "A rich French beef stew, slow-cooked with red wine, vegetables and herbs.",
      image: "/images/beef-bourguignon.jpg",
      time: "3 hours",
      ingredients: [
        "800g stewing beef",
        "150g bacon",
        "2 carrots",
        "1 onion",
        "2 garlic cloves",
        "500ml red wine",
        "300ml beef stock",
        "200g mushrooms",
        "Fresh thyme",
        "Salt and pepper"
      ],
      instructions: [
        "Cut the beef into chunks and season with salt and pepper.",
        "Brown the beef and bacon in a large casserole dish.",
        "Add the chopped carrots, onion and garlic.",
        "Pour in the red wine and beef stock.",
        "Add thyme and simmer gently until the beef is tender.",
        "Add mushrooms towards the end of cooking and serve."
      ]
    },
    {
      title: "Vietnamese Pho",
      category: "Vietnamese Cuisine",
      page: 4,
      description: "A fragrant noodle soup with aromatic broth, herbs and rice noodles.",
      image: "/images/pho.jpg",
      time: "2 hours",
      ingredients: [
        "200g rice noodles",
        "400g beef bones",
        "200g thinly sliced beef",
        "1 onion",
        "1 piece of fresh ginger",
        "2 star anise",
        "1 cinnamon stick",
        "Fresh coriander",
        "Spring onions",
        "Fish sauce"
      ],
      instructions: [
        "Char the onion and ginger to develop their flavour.",
        "Simmer the beef bones with spices, onion and ginger to make the broth.",
        "Strain the broth and season with fish sauce.",
        "Cook the rice noodles according to the packet instructions.",
        "Place noodles and sliced beef into serving bowls.",
        "Pour over the hot broth and garnish with fresh herbs."
      ]
    },
    {
      title: "Spaghetti Aglio e Olio",
      category: "Italian Cuisine",
      page: 5,
      description: "A simple Italian pasta dish with garlic, olive oil and chilli.",
      image: "/images/aglio-olio.jpg",
      time: "20 minutes",
      ingredients: [
        "200g spaghetti",
        "4 garlic cloves",
        "60ml olive oil",
        "1 tsp chilli flakes",
        "Fresh parsley",
        "Salt",
        "Parmesan (optional)"
      ],
      instructions: [
        "Cook the spaghetti in salted boiling water.",
        "Thinly slice the garlic.",
        "Gently heat olive oil in a pan and add the garlic.",
        "Add the chilli flakes and cook briefly without burning the garlic.",
        "Add the cooked spaghetti and a little pasta water.",
        "Toss together and finish with fresh parsley."
      ]
    }
  ];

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

  /* ========================================
     question pool and responses for the chatbot
  ======================================== */

  const questions = [
    "What are some of your achievements?",
    "Tell me about your early life",
    "Let's explore some of your recipes!",
  ];

  const responses = {
    "Tell me about your early life":
      "I was born on June 25th, 1956 in Manhattan. I developed an interest in cooking at a young age from a holiday in France.",

    "What are some of your major achievements?":
      "I became renowned for my transparent view of the culinary world, and my disdain for the commercialisation of cookings.",

    "Show me a recipe":
      "Let's explore a recipe inspired by my travels. What would you like to cook?"
  };

  /* ========================================
     chatbot functions
  ======================================== */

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

  // Restarts chat interface
  function restartChat() {
    setMessages([
      {
        sender: "bot",
        text: "Welcome back! What would you like to know about Anthony Bourdain?",
        time: new Date()
      }
    ]);
  }

  /* ========================================
     main page
  ======================================== */

  return (
    <div className="app">

      <header className="header">
        <h1>Anthony Bourdain</h1>
        <p>An interactive experience</p>
      </header>

      {page === "home" ? (
        <>
          <main className="welcome">

            <div className="hero-image">
              <img
                src="/images/street-food.jpg"
                alt="A Vietnamese street food vendor preparing food"
              />

              <div className="hero-overlay">
                <p>Your life is not a temple it's an amusement park. Enjoy the ride - Anthony Bourdain</p>
              </div>
            </div>

            <h2>Discover the World Through Food</h2>

            <p className="welcome-description">
              Discover the life, travels and culinary legacy of Anthony Bourdain.
              From the kitchens he worked in to the cultures he explored,
              experience the world through his perspective.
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

            <div className="feature-cards">

              <button
                className="feature-card"
                onClick={() => openChat("Anthony's life and career")}
              >
                <img
                  src="/images/life-career.jpg"
                  alt=""
                />

                <span className="feature-card-content">
                  <strong>Life & Career</strong>
                  <small>Discover the man behind the stories.</small>
                </span>
              </button>

              <button
                className="feature-card"
                onClick={() => setPage("recipe-cover")}
              >
                <img
                  src="/images/recipes.jpg"
                  alt=""
                />

                <span className="feature-card-content">
                  <strong>Food & Recipes</strong>
                  <small>Explore flavours from around the world.</small>
                </span>
              </button>

            </div>
          </main>

          <footer className="site-footer">
            <p>ANTHONY BOURDAIN</p>
            <span>Food | Travel | Culture</span>
            <small>An interactive experience celebrating his life and legacy.</small>
          </footer>
        </>

      ) : page === "recipe-cover" ? (

        /* ========================================
           recipe cover page
        ======================================== */

        <main className="recipe-cover">

          <div className="cover-content">

            <h2>ANTHONY BOURDAIN</h2>

            <div className="cover-divider"></div>

            <h3>A COOKBOOK</h3>

            <p className="cover-description">
              Recipes, stories and flavours from around the world.
            </p>

            <button
              className="open-book-button"
              onClick={() => setPage("recipes")}
            >
              Open Book →
            </button>

          </div>

        </main>

      ) : page === "recipes" ? (

        /* ========================================
           recipe contents page
        ======================================== */

       <main className="recipe-book-page">

          <div className="recipe-navigation-top">

            <button onClick={() => setPage("home")}>
              ← Back to Home
            </button>

            <button onClick={() => setPage("recipe-cover")}>
              ← Back to Cover
            </button>

          </div>

          <div className="recipe-book-heading">
            <h2>Anthony Bourdain's Recipe Book</h2>
            <p>A collection of flavours from around the world.</p>
          </div>

          <div className="book-spread">

            <div className="book-page">

              <p className="book-page-label">ANTHONY BOURDAIN</p>

              <h3>Contents</h3>

              <p className="book-introduction">
                A journey through food, culture and the flavours
                of the places that make the world interesting.
              </p>

              <div className="contents-decoration">
                FOOD | TRAVEL | CULTURE
              </div>

              <span className="book-page-number">01</span>

            </div>

            <div className="book-page">

              <p className="book-page-label">RECIPES FROM AROUND THE WORLD</p>

              <div className="recipe-list">

                {recipes.map((recipe, index) => (
                  <button
                    className="recipe-card"
                    key={recipe.title}
                    onClick={() => {
                      setSelectedRecipe(index);
                      setPage("recipe");
                    }}
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                    />

                    <div>
                      <small>{recipe.category}</small>
                      <h4>{recipe.title}</h4>
                      <p>{recipe.description}</p>

                      <div className="recipe-card-footer">
                        <span>View Recipe →</span>
                        <span>Page {recipe.page}</span>
                      </div>
                    </div>
                  </button>
                ))}

              </div>

              <span className="book-page-number">02</span>

            </div>

          </div>

        </main>

      ) : page === "recipe" ? (

        /* ========================================
           individual recipe page
        ======================================== */

        <main className="recipe-book-page">

          <div className="recipe-navigation-top">

            <button onClick={() => setPage("home")}>
              ← Back to Home
            </button>

            <button onClick={() => setPage("recipes")}>
              ← Back to Contents
            </button>

          </div>
          <h1 className='recipe-book-title'>
            <h1>
            {recipes[selectedRecipe].title}
            </h1>
            <h4/>
            <h2>
              {recipes[selectedRecipe].category}
            </h2>

          </h1>

          <img
            src={recipes[selectedRecipe].image}
            alt={recipes[selectedRecipe].title}
            className="recipe-image"
          />

          <p>{recipes[selectedRecipe].description}</p>

          <h3>Preparation Time</h3>
          <p>{recipes[selectedRecipe].time}</p>

          <div className="recipe-details">

            <section>
              <h3>Ingredients</h3>

              <ul>
                {recipes[selectedRecipe].ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </section>

            <section>
              <h3>Method</h3>

              <ol>
                {recipes[selectedRecipe].instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </section>

          </div>

          <div className="recipe-navigation">

            <button
              onClick={() => setSelectedRecipe(selectedRecipe - 1)}
              disabled={selectedRecipe === 0}
            >
              ← Previous Recipe
            </button>

            <span>
              Page {selectedRecipe + 1} of {recipes.length}
            </span>

            <button
              onClick={() => setSelectedRecipe(selectedRecipe + 1)}
              disabled={selectedRecipe === recipes.length - 1}
            >
              Next Recipe →
            </button>

          </div>

        </main>

      ) : (

        /* ========================================
           chat page
        ======================================== */

        <main className="chat-page">

          <div className="chat-navigation">

            <button onClick={() => setPage("home")}>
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

            <span className="chat-topic-label">
              {selectedTopic}
            </span>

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

      )}

    </div>
  );
}

export default App;
