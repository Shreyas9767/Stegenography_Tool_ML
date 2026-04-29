import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File;
    const message = formData.get("message") as string;
    const password = formData.get("password") as string;

    if (!image || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const backendFormData = new FormData();
    backendFormData.append("image", image);
    backendFormData.append("message", message);
    backendFormData.append("password", password || "default-key");

    const response = await fetch("http://localhost:5000/api/encode", {
      method: "POST",
      body: backendFormData,
    });

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`);
    }

    const imageBlob = await response.blob();

    return new NextResponse(imageBlob, {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": 'attachment; filename="stego-image.png"',
      },
    });
  } catch (error) {
    console.error("Encode API error:", error);
    return NextResponse.json({ error: "Encoding failed" }, { status: 500 });
  }
}
