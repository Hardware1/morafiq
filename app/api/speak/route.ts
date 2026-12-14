
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "مفتاح Gemini غير موجود في .env.local" },
        { status: 500 }
      );
    }

    const body = await request.json();
    const text = body.text;

    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "لا يوجد نص لقراءته." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash-tts",
          input: [
            {
              type: "user_input",
              content: [
                {
                  type: "text",
                  text: text,
                  annotations: [
                    {
                      type: "speech_metadata",
                      style:
                        "Warm, gentle, reassuring feminine-sounding narrator. Speak clearly and naturally in Arabic, with an Algerian Arabic accent when supported. Calm and caring healthcare companion.",
                    },
                  ],
                },
              ],
            },
          ],
          response_format: {
            type: "audio",
          },
          generation_config: {
            speech_config: [
              {
                voice: "Aoede",
              },
            ],
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Gemini TTS API Error:", response.status, result);

      return NextResponse.json(
        {
          error:
            result.error?.message ||
            "Gemini رفض طلب إنشاء الصوت.",
        },
        { status: response.status }
      );
    }

    const audioData =
      result.output_audio?.data ||
      result.steps
        ?.flatMap((step: any) => step.content || [])
        .find((item: any) => item.type === "audio")?.data;

    if (!audioData) {
      console.error("Gemini response has no audio:", result);

      return NextResponse.json(
        { error: "لم يرجع Gemini أي ملف صوتي." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      audio: audioData,
    });
  } catch (error) {
    console.error("MORAFIQ TTS Error:", error);

    return NextResponse.json(
      { error: "تعذر إنشاء صوت تَقوى." },
      { status: 500 }
    );
  }
}