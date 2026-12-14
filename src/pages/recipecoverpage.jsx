/* ========================================
        recipe cover page
======================================== */

<<<<<<< HEAD
import { useNavigate } from 'react-router-dom'
=======
import { useState, useEffect, useRef } from 'react'
>>>>>>> 547c767701664093a93b4477d954836c257fe038
import '../App.css'

  function RecipeCoverPage() {
    const navigate = useNavigate();

    return (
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
              onClick={() => navigate("/recipes")}
            >
              Open Book →
            </button>

          </div>

        </main>
    );
}

export default RecipeCoverPage;