// server/index.mjs
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("Missing GEMINI_API_KEY in server/.env");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

app.post("/api/generate", async (req, res) => {
  try {
    // 1. Get BOTH prompt and history from the request body
    const { prompt, history } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }

    // 2. Start a chat session with the provided history
    const chat = model.startChat({
      history: history || [], // Use history if it exists, otherwise start fresh
    });

    // 3. Send the new prompt to the ongoing chat session
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ text });
    
  } catch (err) {
    console.error("Error calling Gemini:", err);
    res.status(500).json({ error: err?.message || "Server error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend proxy listening on http://localhost:${PORT}`));