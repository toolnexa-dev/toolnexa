"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const prompt = input;

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      const aiMessage: Message = {
        role: "assistant",
        text: data.result,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "❌ " + error.message,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold">
          AI <span className="text-cyan-400">Chatbot</span>
        </h1>

        <p className="text-gray-400 mt-3">
          Ask anything and get AI-powered answers.
        </p>

        <div className="mt-8 bg-white/10 border border-cyan-500 rounded-3xl p-6">
          <div className="h-[500px] overflow-y-auto bg-black/30 rounded-xl p-4 space-y-4">
            {messages.length === 0 && (
              <p className="text-gray-500 text-center">
                Start chatting with AI...
              </p>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[80%] p-4 rounded-xl whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "ml-auto bg-cyan-400 text-black"
                    : "mr-auto bg-gray-800"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bg-gray-800 p-4 rounded-xl w-fit">
                AI is thinking...
              </div>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Ask anything..."
              className="flex-1 bg-black rounded-xl p-4 outline-none"
            />

            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-cyan-400 text-black px-8 rounded-xl font-bold"
            >
              Send
            </button>
          </div>

          <button
            onClick={clearChat}
            className="mt-5 bg-red-500 px-6 py-2 rounded-xl font-bold"
          >
            Clear Chat
          </button>
        </div>
      </div>
    </main>
  );
}