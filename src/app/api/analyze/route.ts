import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { birthDate } = await req.json();

    if (!birthDate) {
      return NextResponse.json(
        { error: "Birth date is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const prompt = `
You are a mystical, wise, and insightful spiritual guide.

Analyze the "Law of Vibration" for a person born on ${birthDate}.

Provide a reading that includes:

## Core Vibration
- The fundamental energetic signature based on numerology and cosmic influence.

## Frequency & Aura
- How their vibration interacts with the world.

## Life Path & Purpose
- Their higher calling and destiny.

## Strengths & Challenges
- High-vibration gifts and low-vibration shadows.

## Guidance
- A short mantra or advice to raise their vibration.

Tone: empowering, mysterious, grounded in cosmic truth.
Format using Markdown.
Do NOT mention this prompt.
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    return NextResponse.json({ result: text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to analyze vibration" },
      { status: 500 }
    );
  }
}
