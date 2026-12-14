/* ========================================
     main page
  ======================================== */

import { useNavigate } from 'react-router-dom'
//import './App.css'

  function Splash() {
    const navigate = useNavigate();

    return (
        <div className="app">

        <header className="header">
            <h1>Anthony Bourdain</h1>
            <p>An interactive experience</p>
        </header>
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
                    onClick={() => navigate('/chatbot', {
                    state: { topic: "Anthony's life and career" }
                    })}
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
                    onClick={() => navigate('/recipe-cover')}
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
        </div>
    );
}

export default Splash;