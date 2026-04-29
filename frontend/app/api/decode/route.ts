import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File;
    const password = formData.get("password") as string;

    if (!image) {
      return NextResponse.json(
        { error: "Missing image file" },
        { status: 400 }
      );
    }

    const backendFormData = new FormData();
    backendFormData.append("image", image);
    backendFormData.append("password", password || "default-key");

    const response = await fetch("http://localhost:5000/api/decode", {
      method: "POST",
      body: backendFormData,
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    const result = await response.json();

    return NextResponse.json({
      message: result.message,
      detection: {
        suspicious: result.detection?.suspicious || false,
        confidence: result.detection?.confidence || 0.5,
      },
    });
  } catch (error) {
    console.error("Decode API error:", error);
    return NextResponse.json({ error: "Decoding failed" }, { status: 500 });
  }
}
