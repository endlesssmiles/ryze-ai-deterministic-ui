"use client";

import Editor from "@monaco-editor/react";

type CodePanelProps = {
  code: string;
};

export default function CodePanel({ code }: CodePanelProps) {
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="border-b p-3 flex items-center justify-between bg-white">
        <h3 className="font-semibold">Generated Code</h3>
        {code && (
          <button
            onClick={handleCopy}
            className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
          >
            Copy
          </button>
        )}
      </div>

      {/* Editor */}
      <div className="flex-1">
        {code ? (
          <Editor
            height="100%"
            defaultLanguage="typescript"
            value={code}
            theme="vs-light"
            options={{
              readOnly: true,
              minimap: { enabled: false },
              fontSize: 13,
              lineNumbers: "on",
              scrollBeyondLastLine: false,
            }}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            No code generated yet
          </div>
        )}
      </div>
    </div>
  );
}
