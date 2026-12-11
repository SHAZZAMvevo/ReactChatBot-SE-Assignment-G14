import express from "express";
import cors from "cors";

/* ========================================
   import core packages
======================================== */

const app = express();
const port = 3000;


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
   server routes
======================================== */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});