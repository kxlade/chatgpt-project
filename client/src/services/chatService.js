export async function sendMessage(message, onChunk) {
    const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
    });

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to communicate with AI");
    }

    if (!response.body) throw new Error("Streaming is not supported by this browser");

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let reply = "";

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        reply += chunk;
        onChunk?.(chunk);
    }

    const finalChunk = decoder.decode();
    if (finalChunk) {
        reply += finalChunk;
        onChunk?.(finalChunk);
    }

    return reply;
}
