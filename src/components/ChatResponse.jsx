import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatResponse({ messages }) {
    if (!messages.length) return null;

    return (
        <section className="chat-response-list" aria-label="Conversation" aria-live="polite">
            {messages.map((message) => (
                <article className="chat-response-turn" key={message.id}>
                    <div className="chat-response-prompt">
                        <span className="chat-response-label">You</span>
                        <p>{message.prompt}</p>
                    </div>
                    <div className="chat-response-answer">
                        <span className="chat-response-label">Assistant</span>
                        {message.reply ? (
                            <div className="markdown">
                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                    {message.reply}
                                </ReactMarkdown>
                            </div>
                        ) : (
                            <p className="chat-response-thinking">
                                {message.error || "Generating response..."}
                            </p>
                        )}
                    </div>
                </article>
            ))}
        </section>
    );
}