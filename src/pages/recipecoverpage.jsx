/* ========================================
        recipe cover page
======================================== */

import { useState, useEffect, useRef } from 'react'
//import './App.css'

  function recipeCoverPage() {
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
    )}

export default recipeCoverPage;