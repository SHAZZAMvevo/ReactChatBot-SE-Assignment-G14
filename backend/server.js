import express from "express";
import cors from "cors";
import replies from './replies.json' with { type: "json" };
// import { recipes } from '../src/recipesData';

// Import core packages
const app = express();
const port = 5001;

// Import middleware
app.use(express.json());
app.use(cors());

// Ping endpoint
app.get("/", (req, res) => {
    res.send("Anthony Bourdain Chatbot API is running");
    });

// Chatbot message endpoint
    let replyLoop = 0; // Enables variety in chatbot replies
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
    // Tracks variety in dynamic replies
    replyLoop++;
    if (replyLoop >= 4) {
        replyLoop = 1
    }

    // Checks scripted replies for matching responses to the suggested questions in front end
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
    } else if (questionTrimmed.includes("food")) {
        if (questionTrimmed.includes("good")) {
            return res.json({
                reply: replies["food"]["4"]
            });
        } else if (questionTrimmed.includes("favourite")) {
            return res.json({
                reply: replies["food"]["5"]
            });
        } else if (questionTrimmed.includes("bad")) {
            return res.json({
                reply: replies["food"]["2"]
            });
        } else if (questionTrimmed.includes("worst")) {
            return res.json({
                reply: replies["food"]["1"]
            });
        } else {
            return res.json({
                reply: replies["food"]["3"]
            });
        }
    } else if (questionTrimmed.includes("quote")) {
        if (questionTrimmed.includes("inspirational")) {
            return res.json({
                reply: replies["quotes"][3]
            });
        } else if (questionTrimmed.includes("sad")) {
            return res.json({
                reply: replies["quotes"][2]
            });
        } else if (questionTrimmed.includes("fun")) {
            return res.json({
                reply: replies["quotes"][5]
            });
        } else if (questionTrimmed.includes("memorable")) {
            return res.json({
                reply: replies["quotes"][1]
            });
        } else {
            return res.json({
                reply: replies["quotes"][6]
            });
        }
    }
    // Dead end response
    else {
        return res.json({
            reply: replies["oops"][replyLoop]
        });
    };
        
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});