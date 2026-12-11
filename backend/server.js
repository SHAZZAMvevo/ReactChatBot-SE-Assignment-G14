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
    reply = "I was born on 25 June 1956 in New York City and grew up in Leonia, New Jersey. My interest in food developed during a childhood trip to France, where I discovered how food could connect people and cultures.";

    } else if (question.includes("career") || question.includes("chef")) {
        reply = "I spent many years working in professional kitchens in New York. I eventually became executive chef at Brasserie Les Halles. Working in restaurants taught me a great deal about food, people and the realities of the culinary world.";

    } else if (question.includes("travel") || question.includes("country")) {
        reply = "I travelled extensively throughout my career, exploring different countries and cultures through their food. I believed that sharing a meal with people was one of the best ways to understand their lives and traditions.";

    } else if (question.includes("achievement") || question.includes("award")) {
        reply = "I'm best known for my television series, including A Cook's Tour, No Reservations and Parts Unknown. Through these programmes, I was able to explore food, travel and culture while sharing stories from around the world.";

    } else {
        reply = "That's an interesting question. I'd love to explore more about my life, career, travels and experiences. Try asking me about one of those topics.";
    }

    res.json({ reply });
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});