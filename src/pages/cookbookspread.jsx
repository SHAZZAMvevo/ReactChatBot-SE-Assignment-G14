/* ========================================
        recipe cookbook spread page
======================================== */

<<<<<<< HEAD
import { useNavigate} from 'react-router-dom';
import { recipes } from '../recipesData';
import '../App.css';
=======
import { useState, useEffect, useRef } from 'react'
import '../App.css'
>>>>>>> 547c767701664093a93b4477d954836c257fe038

  function CookbookSpread() {
    const navigate = useNavigate();

    return (
       <main className="recipe-book-page">

          <div className="recipe-navigation-top">

            <button onClick={() => navigate("/")}>
              ← Back to Home
            </button>

            <button onClick={() => navigate("/cookbook")}>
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
                    onClick={() => navigate('/recipes',{ state: {selectedRecipe: index}
                    })}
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

export default CookbookSpread;