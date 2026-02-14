"use client";

import { useEffect, useState } from "react";
import * as React from "react";
import * as Babel from "@babel/standalone";

// Import all deterministic components
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Table from "@/components/ui/Table";
import Modal from "@/components/ui/Modal";
import Sidebar from "@/components/ui/Sidebar";
import Navbar from "@/components/ui/Navbar";
import Chart from "@/components/ui/Chart";

type PreviewPanelProps = {
  code: string;
};

export default function PreviewPanel({ code }: PreviewPanelProps) {
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) {
      setComponent(null);
      setError(null);
      return;
    }

    try {
      // 🔹 1. Extract the GeneratedComponent function safely
      let cleanCode = code.trim();

      // Remove markdown fences
      cleanCode = cleanCode
        .replace(/```[a-z]*\n?/gi, "")
        .replace(/```/g, "")
        .trim();

      // Extract only the function block starting from "function GeneratedComponent"
      const fnMatch = cleanCode.match(/function\s+GeneratedComponent[\s\S]*/);

      if (!fnMatch) {
        throw new Error("GeneratedComponent function not found in output");
      }

      cleanCode = fnMatch[0];

      // 🔹 3. Transpile JSX → JS
      const transpiled = Babel.transform(cleanCode, {
        presets: ["react"],
      }).code;

      if (!transpiled) {
        throw new Error("Transpilation failed");
      }

      // 🔹 4. Create executable component safely
      const createComponent = new Function(
        "React",
        "Button",
        "Card",
        "Input",
        "Table",
        "Modal",
        "Sidebar",
        "Navbar",
        "Chart",
        `${transpiled}; return GeneratedComponent;`
      );

      const GeneratedComponent = createComponent(
        React,
        Button,
        Card,
        Input,
        Table,
        Modal,
        Sidebar,
        Navbar,
        Chart
      );

      // 🔹 5. Validate result
      if (typeof GeneratedComponent !== "function") {
        throw new Error("GeneratedComponent is not a valid function");
      }

      setComponent(() => GeneratedComponent);
      setError(null);
    } catch (err) {
      console.error("Preview render error:", err);
      setError(err instanceof Error ? err.message : "Failed to render preview");
      setComponent(null);
    }
  }, [code]);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="border-b p-3 bg-white">
        <h3 className="font-semibold">Live Preview</h3>
      </div>

      {/* Preview */}
      <div className="flex-1 overflow-auto p-6 bg-gray-50">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded p-4 text-red-700 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!code && !error && (
          <div className="flex items-center justify-center h-full text-gray-400 text-sm">
            No preview available
          </div>
        )}

        {Component && !error && (
          <div className="h-full p-6 bg-gray-50 flex items-start justify-center overflow-auto">
            <div className="w-full max-w-2xl">
              <Component />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
