import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { GENERATOR_PROMPT } from "@/lib/prompts";
import { validatePlan } from "@/lib/validatePlan";
import { UIPlan } from "@/types/plan";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { plan } = await req.json();

    if (!plan) {
      return NextResponse.json({ error: "Plan is required" }, { status: 400 });
    }

    // Validate the plan against whitelist
    const validation = validatePlan(plan as UIPlan);
    if (!validation.valid) {
      return NextResponse.json(
        { error: "Invalid plan", details: validation.errors },
        { status: 400 }
      );
    }

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: GENERATOR_PROMPT,
        },
        {
          role: "user",
          content: JSON.stringify(plan),
        },
      ],
      temperature: 0.3,
    });

    let code = response.choices[0].message.content || "";

    // Extract code from markdown if present
    if (code.includes("```")) {
      const match = code.match(/```(?:typescript|tsx|jsx)?\n([\s\S]*?)```/);
      if (match) {
        code = match[1].trim();
      }
    }

    return NextResponse.json({ code });
  } catch (error) {
    console.error("Generator error:", error);
    return NextResponse.json(
      { error: "Failed to generate code" },
      { status: 500 }
    );
  }
}
