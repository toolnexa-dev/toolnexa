import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const formData = await request.formData();

  const file = formData.get("file") as File | null;
  const quality = (formData.get("quality") as string) || "screen";

  if (!file) {
    return NextResponse.json(
      { error: "No PDF file uploaded." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    filename: file.name,
    size: file.size,
    quality,
    message: "Upload received successfully."
  });
}