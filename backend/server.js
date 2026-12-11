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
   chatbot message endpoint
======================================== */

app.post("/api/chatbot", (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({
            error: "Message is required"
        });
    }

    const question = message.toLowerCase();
    let reply;

    if (question.includes("early life") || question.includes("childhood")) {
        reply = "I was born on 25 June 1956 in New York City and grew up in Leonia, New Jersey. I developed an interest in food from an early age. A childhood trip to France helped spark my fascination with food and different cultures. I later attended the Culinary Institute of America and went on to build a career in professional kitchens.";
    } else {
        reply = "That's an interesting question. I'm still learning about my life, travels and career. Try asking me about my early life or childhood.";
    }

    res.json({ reply });
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});