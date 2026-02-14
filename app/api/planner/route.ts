import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { PLANNER_PROMPT } from "@/lib/prompts";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    console.log("🔑 Groq API Key exists:", !!process.env.GROQ_API_KEY);
    console.log("📝 User message:", message);

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: PLANNER_PROMPT },
        { role: "user", content: message },
      ],
      temperature: 0.2,
    });

    console.log("✅ Groq response received");
    
    const rawText = completion.choices[0]?.message?.content || "";
    console.log("📄 Raw response:", rawText.substring(0, 200));

    // 🔹 Extract first JSON object from the text (handles extra text/markdown)
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      console.error("❌ No JSON found in response:", rawText);
      throw new Error("No valid JSON returned from planner");
    }

    let plan;
    try {
      plan = JSON.parse(jsonMatch[0]);
      console.log("✅ JSON parsed successfully");
    } catch (parseError) {
      console.error("❌ JSON parse error:", parseError);
      console.error("Failed to parse:", jsonMatch[0].substring(0, 200));
      throw new Error(`Invalid JSON from LLM: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
    }

    return NextResponse.json({ plan });
  } catch (error: any) {
    console.error("❌ Planner error:", {
      message: error.message,
      code: error.code,
      status: error.status,
    });

    return NextResponse.json(
      { error: "Failed to generate plan", details: error.message },
      { status: 500 }
    );
  }
}
