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
    if (replies["scripted"][questionTrimmed]) {
        return res.json({
            reply: replies["scripted"][questionTrimmed]
        });
    }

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
            reply: replies["oops"]["1"]
        });
    };
        
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});