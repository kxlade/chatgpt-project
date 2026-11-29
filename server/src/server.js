import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import Groq from "groq-sdk";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createChatRouter } from "./routes/chat.js";
import process from "node:process";

const serverDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(serverDirectory, "../.env") });

const app = express();
const groq = process.env.GROQ_API_KEY
    ? new Groq({ apiKey: process.env.GROQ_API_KEY })
    : null;

app.use(cors());
app.use(express.json());
app.use("/api/chat", createChatRouter(groq));

const port = Number(process.env.PORT) || 5000;
app.listen(port, "127.0.0.1", () => {
    console.log(`Chat API listening on http://127.0.0.1:${port}`);
});
