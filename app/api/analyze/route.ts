
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "مفتاح Gemini غير موجود." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "لم يتم اختيار أي وثيقة." },
        { status: 400 }
      );
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "نوع الملف غير مدعوم." },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "الحد الأقصى لحجم الملف هو 10 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
أنت المساعد الذكي التثقيفي داخل تطبيق MORAFIQ الجزائري.

مهمتك:
1. قراءة الوثيقة واستخراج المعلومات الظاهرة فيها.
2. شرح المصطلحات الطبية بلغة عربية بسيطة.
3. تنظيم المعلومات في عناوين ونقاط واضحة.
4. اقتراح أسئلة يمكن للمريض طرحها على طبيبه.

قواعد السلامة:
- لا تقدم تشخيصا طبيا.
- لا تقترح علاجا ولا تغير جرعات الأدوية.
- لا تخترع معلومات غير موجودة.
- إذا كان النص غير واضح، صرّح بذلك.
- ميّز بين ما ورد في الوثيقة وما هو مجرد شرح.
- ذكّر المريض بالرجوع إلى الطبيب عند الحاجة.

حلّل الوثيقة باللغة العربية بطريقة مبسطة ومنظمة.
              `,
            },
            {
              inlineData: {
                mimeType: file.type,
                data: buffer.toString("base64"),
              },
            },
          ],
        },
      ],
    });

    return NextResponse.json({
      success: true,
      analysis: response.text || "لم يتم استخراج نص من الوثيقة.",
    });

  } catch (error) {
    console.error("MORAFIQ Gemini Error:", error);

    return NextResponse.json(
      { error: "تعذر تحليل الوثيقة. تحقق من المفتاح والاتصال وحاول مجددا." },
      { status: 500 }
    );
  }
}