import { NextResponse } from "next/server";
import crypto from "crypto";

// Helper function to calculate SHA-256 hash
function sha256(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

// SHA-256 Hashes of allowed passcodes (irreversible mathematical hashes)
// "GDCiswa26" -> 6b932bad616a74eb28c1b778079ef682b8eaaf31c7ed17c2ee978b4986630d1f
const ALLOWED_HASHES = new Set([
  "6b932bad616a74eb28c1b778079ef682b8eaaf31c7ed17c2ee978b4986630d1f",
]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { passcode } = body;

    if (!passcode || typeof passcode !== "string") {
      return NextResponse.json(
        { success: false, message: "Passcode is required." },
        { status: 400 }
      );
    }

    const inputTrimmed = passcode.trim();
    const inputUpper = inputTrimmed.toUpperCase();

    // 1. Check environment variable from .env.local / Vercel Settings
    const envPasscode = process.env.GDC_SECTION_PASSCODE;
    if (envPasscode && (inputTrimmed === envPasscode || inputUpper === envPasscode.toUpperCase())) {
      return NextResponse.json({ success: true, message: "Access granted." });
    }

    // 2. Check SHA-256 cryptographic hashes
    const inputHash = sha256(inputUpper);
    if (ALLOWED_HASHES.has(inputHash)) {
      return NextResponse.json({ success: true, message: "Access granted." });
    }

    return NextResponse.json(
      { success: false, message: "Incorrect access passcode. Please try again." },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error during verification." },
      { status: 500 }
    );
  }
}
