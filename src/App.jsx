import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Marco Pierre White</h1>
        <h2 />
        <h3 />
        <p>An interactive experience</p>
      </header>

    <main className="welcome">
      <h2> Welcome!</h2>
      <p>Discover the life, career and culinary journey of Marco Pierre White.</p>

      <p> What would you like to explore?</p>
        <div className="options">
          <button>Get to know Marco</button>
          <button>Explore Marco's Recipes</button>
        </div>
      </main>
    </div>
  );
}

export default App