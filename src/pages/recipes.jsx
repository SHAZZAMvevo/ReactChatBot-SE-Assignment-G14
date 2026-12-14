/* ========================================
        individual recipe page
======================================== */
import { useState, useEffect, useRef } from 'react'
//import './App.css'

function recipes() {
    
    const [page, setPage] = useState("home");
    const [selectedRecipe, setSelectedRecipe] = useState(0);
    const chatWindowRef = useRef(null);
    const bottomRef = useRef(null);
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

    }

export default recipes;