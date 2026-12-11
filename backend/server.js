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

    res.json({
        reply: `You asked Anthony: ${message}`
    });
});

/* ========================================
   start server
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});