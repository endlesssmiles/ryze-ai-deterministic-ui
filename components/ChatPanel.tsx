"use client";

import { useState } from "react";

type ChatPanelProps = {
  setCode: (code: string) => void;
};

export default function ChatPanel({ setCode }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);

  const handleGenerate = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
      // Call planner
      const planRes = await fetch("/api/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!planRes.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I couldn't understand that request. Please try rephrasing.",
          },
        ]);
        setCode(`function GeneratedComponent() {
  return (
    <Card title="Invalid request">
      <p>Please try rephrasing your request.</p>
    </Card>
  );
}`);
        setIsLoading(false);
        return;
      }
      const { plan } = await planRes.json();

      // Call generator
      const codeRes = await fetch("/api/generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      if (!codeRes.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "I had trouble generating that component. Please try a simpler request.",
          },
        ]);
        setIsLoading(false);
        return;
      }
      const { code } = await codeRes.json();

      // Call explainer
      const explainRes = await fetch("/api/explainer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      if (!explainRes.ok) throw new Error("Explanation failed");
      const { explanation } = await explainRes.json();

      setCode(code);
      setMessages((prev) => [...prev, { role: "assistant", content: explanation }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `❌ Error: ${error instanceof Error ? error.message : "Unknown error"}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="border-b p-4">
        <h2 className="font-bold text-lg">Ryze AI</h2>
        <p className="text-sm text-gray-600">Deterministic UI Generator</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-gray-400 text-sm">
            <p className="mb-2">Ask me to create a UI!</p>
            <p className="text-xs">
              Examples:
              <br />• "Create a login form"
              <br />• "Build a dashboard with cards"
              <br />• "Make a data table"
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-3 rounded ${
              msg.role === "user"
                ? "bg-blue-100 ml-auto max-w-[80%]"
                : "bg-gray-100 mr-auto max-w-[80%]"
            }`}
          >
            <div className="text-xs font-semibold mb-1">
              {msg.role === "user" ? "You" : "Ryze AI"}
            </div>
            <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
          </div>
        ))}

        {isLoading && (
          <div className="bg-gray-100 p-3 rounded max-w-[80%]">
            <div className="text-xs font-semibold mb-1">Ryze AI</div>
            <div className="text-sm">Generating UI...</div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t p-3 bg-gray-50">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
            placeholder="Describe the UI you want..."
            className="flex-1 border rounded px-3 py-2 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-black text-white rounded text-sm disabled:opacity-50"
          >
            Generate
          </button>
        </div>
      </div>
    </div>
  );
}
