
// server/src/server.js

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import process from "node:process"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "A valid message is required",
            });
        }

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: message,
                },
            ],
            model: "openai/gpt-oss-20b",
            stream: true,
        });

        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache, no-transform");
        res.setHeader("Transfer-Encoding", "chunked");

        for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content;
            if (content) res.write(content);
        }
        res.end();

    } catch (error) {
        console.error("Groq API error:", error.message);

        if (res.headersSent) return res.end();
        res.status(500).json({
            error: "Something went wrong processing your request",
        });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Server running");
});
