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
    res.send("Anthony Bourdain Chatbot API is running");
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
    reply = "I was born in New York City in 1956 and grew up in Leonia, New Jersey. I developed a passion for food at a young age, which eventually led me to pursue a career in the culinary world.";

    } else if (question.includes("career") || question.includes("chef")) {
        reply = "I started my culinary career as a dishwasher and worked my way up to become a chef. I gained recognition for my work in the kitchen and later transitioned into television, hosting shows like 'A Cook's Tour' and 'No Reservations', where I explored global cuisines and cultures.";

    } else if (question.includes("travel") || question.includes("country")) {
        reply = "I spent a lot of time travelling and exploring different countries and cultures through their food. I hosted several travel and food shows, including A Cook's Tour, No Reservations and Parts Unknown, which allowed me to share my experiences with a global audience.";

    } else if (question.includes("achievement") || question.includes("award")) {
        reply = "I received several awards and accolades throughout my career, including multiple Emmy Awards for my television work. I was also a bestselling author, with books like 'Kitchen Confidential' and 'Medium Raw' that offered insights into the culinary world.";

    } else {
        reply = "I'm sorry, I don't have information on that topic. Please ask me about my early life, career, travels, or achievements.";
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