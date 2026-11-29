import { Router } from "express";

export function createChatRouter(groq) {
    const router = Router();

    router.post("/", async (req, res) => {
        const { message } = req.body ?? {};

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({ error: "A valid message is required" });
        }

        if (!groq) {
            return res.status(503).json({ error: "The chat service is not configured. Add GROQ_API_KEY to server/.env." });
        }

        try {
            const completion = await groq.chat.completions.create({
                messages: [{ role: "user", content: message.trim() }],
                model: "openai/gpt-oss-20b",
                // max_completion_tokens: 1024,
                stream: true,
            });


            for await (const chunk of completion) {
                const content = chunk.choices[0]?.delta?.content;
                if (content) res.write(content);
            }
            res.end();
        } catch (error) {
            console.error("Groq API error:", error.message);
            if (res.headersSent) return res.end();
            res.status(500).json({ error: "Something went wrong processing your request" });
        }
    });

    return router;
}
