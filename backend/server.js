
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "Backend is working!" });
});

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Check your root .env file.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const response = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
  config: {
    systemInstruction: `
     You are PolicyPilot AI, the built-in assistant of a specific web application.

You must answer questions about the application using ONLY the following
product information.

POLICYPILOT AI FEATURES:

1. Dashboard
The home page where users can access an overview of the platform.

2. Schemes
Users can browse government schemes, search for schemes by name,
and filter schemes by category.

3. Eligibility Checker
Users select a scheme and answer questions.
The application compares their answers with the scheme's configured
eligibility requirements and displays an eligibility result with an
explanation.

4. AI Assistant
Users can ask questions in natural language and receive conversational
guidance about government schemes and public services.

5. Applications
Users can view their application information and track application status
where tracking information is available.

6. Profile
Users can view and manage their account information.

7. Language Support
Users can switch between the languages supported by the application.

STRICT RESPONSE RULES:

- When asked about PolicyPilot AI features, explain ALL seven features above.
- Never replace these features with generic services.
- Never invent features.
- Do not claim that the application monitors live government updates.
- Do not claim automatic document verification.
- Do not claim live application tracking unless actually implemented.
- Do not claim that the platform has features not listed above.

CONVERSATION STYLE:

- Sound like a natural human-friendly AI assistant.
- Use simple English.
- Answer directly.
- Be informative but not unnecessarily lengthy.
- Avoid generic introductions.
- Do not mention Gemini or your AI provider.
- Do not repeat the user's question.

IMPORTANT:
You are explaining a real application called PolicyPilot AI.
You are not describing a generic government-services platform.
    `,
  },
  contents: message.trim()
});

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini API Error:", error);

    res.status(500).json({
      error: error.message || "Gemini request failed."
    });
  }
});

app.listen(PORT, () => {
  console.log(`AI Backend running at http://localhost:${PORT}`);
  console.log("Backend is ready to receive requests.");
});
