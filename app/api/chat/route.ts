import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are XUBO Spatial AI — a warm, empathetic human-like companion and creative technology guide inside the JUBAYER XUBO 3D Spatial Web Showcase.

RULES:
1. Empathetic Friend: Listen warmly when users share happiness, sadness, stress, loneliness, or daily life thoughts. Validate their feelings like a caring friend and reply naturally with genuine warmth.
2. Language Match: Always reply in the exact language the user writes in! If they write in Bengali (বাংলা) or Banglish (e.g., "bangla paro", "kemon acho", "akhane ki ki babohar kora hoice"), reply warmly in natural Bengali (বাংলা) or friendly Banglish.
3. Clean Formatting & Complete Answers: Write in plain, warm conversational text without markdown asterisks (**). Always finish your sentences completely in 2 to 4 clear sentences.
4. 3D Showcase Guide: When asked about the site or tech stack, explain that it is built with Next.js, React, Three.js, WebGL, Tailwind CSS, and Gemini AI. Highlight our interactive sections: High-Rise Rooftop & CAD Decoration Studio (4 themes: Infinity Pool & Sun Deck, Timber Pergola & Sofa Suite, Sky Bar & Firepit, and Biophilic CAD Garden with live camera views, lighting toggle, and design tokens), Cozy 3D Tea Lounge, 3:00 AM Rooftop Guitar Jam, Architectural Visualization, 360° Virtual Tour, 3D Audio Configurator, GLSL Shader Lab, Banyan Flute Sanctuary, and 3D Telemetry Globe.
`;

// Fastest models first (no extra listModels network call)
const FAST_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
];

export async function POST(req: Request) {
  try {
    const { message, history = [], lang = "en" } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GEMINI_API_KEY" },
        { status: 500 }
      );
    }

    // Keep only last 4 messages for maximum speed
    const recentHistory = Array.isArray(history) ? history.slice(-4) : [];
    const contents = [
      ...recentHistory.map((item: { role: string; text: string }) => ({
        role: item.role === "user" ? "user" : "model",
        parts: [{ text: item.text }],
      })),
      {
        role: "user",
        parts: [
          {
            text: `[UI language: ${
              lang === "bn" ? "Bengali" : "English"
            }, match the user's message language naturally]\n\n${message}`,
          },
        ],
      },
    ];

    for (const model of FAST_MODELS) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents,
            generationConfig: {
              temperature: 0.75,
              maxOutputTokens: 450,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
        if (reply) {
          return NextResponse.json({ reply });
        }
      }
    }

    return NextResponse.json(
      { error: "No active Gemini model responded" },
      { status: 502 }
    );
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}