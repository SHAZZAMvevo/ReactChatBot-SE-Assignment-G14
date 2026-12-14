/* ========================================
        recipe cookbook spread page
======================================== */

import { useState, useEffect, useRef } from 'react'
//import './App.css'

  function cookBookSpread() {
    const [page, setPage] = useState("home");
    const [selectedRecipe, setSelectedRecipe] = useState(0);
    const [messages, setMessages] = useState([]);
    const [userInput, setUserInput] = useState("");
    const [selectedTopic, setSelectedTopic] = useState("");
    const [isThinking, setIsThinking] = useState(false);
    const chatWindowRef = useRef(null);
    const bottomRef = useRef(null);
    const [isSending, setIsSending] = useState(false);
    const sendingLock = useRef(false);

    return (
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
    )}

export default cookBookSpread;