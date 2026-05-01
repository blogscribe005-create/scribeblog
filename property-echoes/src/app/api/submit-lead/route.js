import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, location, intent, consent, page_url, lead_source } = body;

    if (!email || !location || !intent || consent === undefined) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    console.log("Lead submitted:", {
      email,
      location,
      intent,
      consent,
      page_url: page_url || "",
      lead_source: lead_source || "",
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Submission error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
