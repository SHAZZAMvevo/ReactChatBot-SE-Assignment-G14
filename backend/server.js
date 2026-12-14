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
   All check values should be lowercase!!!
======================================== */
const scriptedOutput = {
    "tell me about your early life": "I was born on June 25th, 1956 in Manhattan. I developed an interest in cooking at a young age from a holiday in France.",
    "what are some of your achievements?": "I became renowned for my transparent view of the culinary world, and my disdain for the commercialisation of cookings.",
    "let's explore some of your recipes!": "Let's explore a recipe inspired by my travels. What would you like to cook?"
};

const wordIndex = {
    "early life": "I was born in New York City in 1956 and grew up in Leonia, New Jersey. I developed a passion for food at a young age, which eventually led me to pursue a career in the culinary world.",
    "career": "I started my culinary career as a dishwasher and worked my way up to become a chef. I gained recognition for my work in the kitchen and later transitioned into television, hosting shows like 'A Cook's Tour' and 'No Reservations', where I explored global cuisines and cultures.",
    "travel": "I spent a lot of time travelling and exploring different countries and cultures through their food. I hosted several travel and food shows, including A Cook's Tour, No Reservations and Parts Unknown, which allowed me to share my experiences with a global audience.", 
    "achievement": "I received several awards and accolades throughout my career, including multiple Emmy Awards for my television work. I was also a bestselling author, with books like 'Kitchen Confidential' and 'Medium Raw' that offered insights into the culinary world."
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

    // IN BUILD - chatbot API calls json database
    

    // Checks scripted replies for matching responses
    if (scriptedOutput[questionTrimmed]) {
        return res.json({
            reply: scriptedOutput[questionTrimmed]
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
            reply: "I was born in New York City in 1956 and grew up in Leonia, New Jersey. I developed a passion for food at a young age, which eventually led me to pursue a career in the culinary world."
        });

    } else if (questionTrimmed.includes("career") || questionTrimmed.includes("chef")) {
        return res.json({
            reply: "I started my culinary career as a dishwasher and worked my way up to become a chef. I gained recognition for my work in the kitchen and later transitioned into television, hosting shows like 'A Cook's Tour' and 'No Reservations', where I explored global cuisines and cultures."
        });

    } else if (questionTrimmed.includes("travel") || questionTrimmed.includes("country")) {
        return res.json({
            reply: "I spent a lot of time travelling and exploring different countries and cultures through their food. I hosted several travel and food shows, including A Cook's Tour, No Reservations and Parts Unknown, which allowed me to share my experiences with a global audience."
        });

    } else if (questionTrimmed.includes("achievement") || questionTrimmed.includes("award")) {
        return res.json({
            reply: "I received several awards and accolades throughout my career, including multiple Emmy Awards for my television work. I was also a bestselling author, with books like 'Kitchen Confidential' and 'Medium Raw' that offered insights into the culinary world."
        });
    }
    // Dead end response
    else {
        return res.json({
            reply: "I'm sorry, I don't have information on that topic. Please ask me about my early life, career, travels, or achievements."
        });
    };
        
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});