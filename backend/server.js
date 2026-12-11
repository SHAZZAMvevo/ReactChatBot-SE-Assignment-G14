import express from "express";
import cors from "cors";

/* ========================================
   import core packages
======================================== */
const app = express();
const port = 5001;

/* ========================================
   import middleware
======================================== */
app.use(express.json());
app.use(cors());

/* ========================================
   test route
======================================== */

app.get("/", (req, res) => {
    res.send("Anthony Bourdain Chatbot API is running!");
    });

/* ========================================
   chatbot replies storage
======================================== */
const scriptedOutput = {
    "Tell me about your early life": "I was born on June 25th, 1956 in Manhattan. I developed an interest in cooking at a young age from a holiday in France.",
    "What are some of your major achievements?": "I became renowned for my transparent view of the culinary world, and my disdain for the commercialisation of cookings.",
    "Show me a recipe": "Let's explore a recipe inspired by my travels. What would you like to cook?"
  };

/* ========================================
   chatbot message endpoint
======================================== */

app.post("/api/chatbot", (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({
            error: "Message is required"
        });
    }
    const questionTrimmed = message.toLowerCase().trim();
    if (scriptedOutput[questionTrimmed]) {
        return res.json({
            message: scriptedOutput[questionTrimmed]
        });
    }
    else {
        return res.json({
            message: "This is a placeholder response as no suitable replies have been found."
        });
    };
        
});
/* -------------- CONSTRUCTION ZONE - Building new response & question handling ---------------------------
app.post("/api/chatbot", (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({
            error: "Message is required"
        });
    }

    const question = message.toLowerCase().trim();
    let reply;

    if (question.includes("early life") || question.includes("childhood")) {
        reply = "I was born on 25 June 1956 in New York City and grew up in Leonia, New Jersey. I developed an interest in food from an early age. A childhood trip to France helped spark my fascination with food and different cultures. I later attended the Culinary Institute of America and went on to build a career in professional kitchens.";
    } else {
        reply = "That's an interesting question. I'm still learning about my life, travels and career. Try asking me about my early life or childhood.";
    }

    res.json({ reply });
});
------------------------------------------------------------------------ */
/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});