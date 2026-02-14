import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { EXPLAINER_PROMPT } from "@/lib/prompts";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { plan } = await req.json();

    if (!plan) {
      return NextResponse.json({ error: "Plan is required" }, { status: 400 });
    }

    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: EXPLAINER_PROMPT,
        },
        {
          role: "user",
          content: JSON.stringify(plan, null, 2),
        },
      ],
      temperature: 0.7,
    });

    const explanation = response.choices[0].message.content || "";

    return NextResponse.json({ explanation });
  } catch (error) {
    console.error("Explainer error:", error);
    return NextResponse.json(
      { error: "Failed to generate explanation" },
      { status: 500 }
    );
  }
}
