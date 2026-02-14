"use client";

import { useState } from "react";
import ChatPanel from "@/components/ChatPanel";
import CodePanel from "@/components/CodePanel";
import PreviewPanel from "@/components/PreviewPanel";

export default function Home() {
  const [code, setCode] = useState("");
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="h-14 border-b bg-white flex items-center justify-between px-4">
        <h1 className="font-semibold tracking-tight">
          Ryze AI – Deterministic UI Generator
        </h1>

        <button
          onClick={() => setHistoryOpen(!historyOpen)}
          className="text-sm border px-3 py-1 rounded bg-gray-50 hover:bg-gray-100 transition"
        >
          {historyOpen ? "Hide History" : "Show History"}
        </button>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Chat Panel */}
        <div className="w-80 border-r bg-white">
          <ChatPanel setCode={setCode} />
        </div>

        {/* Right Workspace */}
        <div className="flex-1 flex flex-col gap-4 p-4 overflow-hidden">
          {/* Code Panel */}
          <div className="flex-1 bg-white border rounded-xl shadow-sm overflow-hidden">
            <CodePanel code={code} />
          </div>

          {/* Preview Panel */}
          <div className="flex-1 bg-white border rounded-xl shadow-sm overflow-hidden">
            <PreviewPanel code={code} />
          </div>
        </div>
      </div>
    </div>
  );
}
