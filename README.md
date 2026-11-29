# ChatGPT Project

## Run locally

1. Install dependencies with `npm install`.
2. Add your Groq API key as `GROQ_API_KEY` in `server/.env` (use `server/.env.example` as a template).
3. Run `npm run dev` from the project root. This starts both the Vite frontend and the chat API.

The frontend sends chat requests to `/api/chat`; Vite proxies them to the local API server on port 5000. You can also start the frontend and API separately with `npm run dev:frontend` and `npm run dev:server`.
