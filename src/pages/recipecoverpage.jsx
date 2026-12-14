/* ========================================
        recipe cover page
======================================== */

import { useNavigate } from 'react-router-dom'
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
              onClick={() => navigate("/cookbookspread")}
            >
              Open Book →
            </button>

          </div>

        </main>
    );
}

export default RecipeCoverPage;