import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
console.log("API Key loaded:", apiKey ? "✅ Yes" : "❌ No");


if (!apiKey) {
  console.error("No API key found. Check your .env file.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
const result = await model.generateContent("What is 2 + 2?");
console.log("Gemini Response:", result.response.text());

  } catch (err) {
    console.error("❌ Error:", err);
  }
}

run();
