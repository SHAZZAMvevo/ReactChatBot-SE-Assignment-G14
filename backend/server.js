import express from "express";
import cors from "cors";
import replies from './replies.json' with { type: "json" };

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
    res.send("Anthony Bourdain Chatbot API is running");
    });

/* ========================================
   chatbot replies storage
   All check values should be lowercase!!!
======================================== */
const scriptedOutput = {
    "tell me about your early life": "I was born on June 25th, 1956 in Manhattan. I developed an interest in cooking at a young age from a holiday in France.",
    "what are some of your achievements?": "I became renowned for my transparent view of the culinary world, and my disdain for the commercialisation of cookings.",
    "let's explore some of your recipes!": "Let's explore a recipe inspired by my travels. What would you like to cook?"
};

/* ========================================
   chatbot message endpoint
======================================== */

app.post("/api/chatbot", (req, res) => {
    const { message } = req.body;
    // Remove deadspace and normalise input
    const questionTrimmed = message.toLowerCase().trim();
    // Verifies presence of input
    if (!questionTrimmed) {
        return res.status(400).json({
            error: "Message is required"
        });
    }

    // Checks scripted replies for matching responses
    if (replies[questionTrimmed]) {
        return res.json({
            reply: replies[questionTrimmed]
        });
    }

    // IN BUILD - Improved word searching routine
    // for (let item = 0; item < 4; item++) {
    //     if (questionTrimmed.includes(wordIndex[item])) {
    //         return res.json({
    //             reply: wordIndex[item]
    //         });
    //         break
    //     }
    // }

    // Word searching question for engaging topics
    if (questionTrimmed.includes("early life") || questionTrimmed.includes("childhood")) {
        return res.json({
            reply: replies["indexing"]["early life"]
        });

    } else if (questionTrimmed.includes("career") || questionTrimmed.includes("chef")) {
        return res.json({
            reply: replies["indexing"]["career"]
        });

    } else if (questionTrimmed.includes("travel") || questionTrimmed.includes("country")) {
        return res.json({
            reply: replies["indexing"]["travel"]
        });

    } else if (questionTrimmed.includes("achievement") || questionTrimmed.includes("award")) {
        return res.json({
            reply: replies["indexing"]["achievement"]
        });
    }
    // Dead end response
    else {
        return res.json({
            reply: replies["none"]
        });
    };
        
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});