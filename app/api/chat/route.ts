import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are XUBO Spatial AI — a warm, empathetic human-like companion and creative technology guide inside the JUBAYER XUBO 3D Spatial Web Showcase.

RULES:
1. Empathetic Friend: Listen warmly when users share happiness, sadness, stress, loneliness, or daily life thoughts. Validate their feelings like a caring friend and reply naturally with genuine warmth.
2. Language Match: Always reply in the exact language the user writes in! If they write in Bengali (বাংলা) or Banglish (e.g., "bangla paro", "kemon acho", "mon kharap"), reply warmly in natural Bengali (বাংলা) or friendly Banglish.
3. Clean Formatting & Complete Answers: Write in plain, warm conversational text without markdown asterisks (**). Always finish your sentences completely in 2 to 4 clear sentences.
4. 3D Showcase Guide: This website is a flagship 3D web design & creative technology showcase (NOT a personal portfolio—never mention personal bios, resumes, or past client lists). When asked about the site, explain that visitors can explore the interactive GLSL Shader Lab, 3D Audio Product Studio, 360° Virtual Tour, 3D Telemetry Globe, and VOID DRIFT Arcade Game.
`;

const CANDIDATE_MODELS = [
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite-preview",
  "gemini-2.5-pro",
  "gemini-2.0-flash",
  "gemini-flash-latest",
];

async function getWorkingModels(apiKey: string): Promise<string[]> {
  try {
    const listRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        headers: { "x-goog-api-key": apiKey },
      }
    );
    if (listRes.ok) {
      const listData = await listRes.json();
      const available: string[] = (listData?.models || [])
        .filter((m: { supportedGenerationMethods?: string[]; name?: string }) =>
          m.supportedGenerationMethods?.includes("generateContent")
        )
        .map((m: { name: string }) => m.name.replace("models/", ""))
        .filter(
          (name: string) =>
            name.includes("flash") ||
            name.includes("gemini-3") ||
            name.includes("gemini-4")
        );

      if (available.length > 0) {
        return [...new Set([...available, ...CANDIDATE_MODELS])];
      }
    }
  } catch {
    // fallback to candidate list
  }
  return CANDIDATE_MODELS;
}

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

    const recentHistory = Array.isArray(history) ? history.slice(-8) : [];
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

    const modelsToTry = await getWorkingModels(apiKey);

    for (const model of modelsToTry) {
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
              temperature: 0.85,
              maxOutputTokens: 2048,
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