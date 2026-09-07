import { NextResponse } from "next/server";
import crypto from "crypto";

// Helper function to calculate SHA-256 hash
function sha256(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

// SHA-256 Hashes of allowed passcodes (irreversible mathematical hashes)
// "GDC2026?" -> 2c6518301768f223111173b590d97db1bccb6595f23a51a2feab3162c4974c36
// "GDC2026" -> 123b18c58a12bfbbf3fa6280fb5a1245197266a973a43819aca64670879b1ee7
const ALLOWED_HASHES = new Set([
  "2c6518301768f223111173b590d97db1bccb6595f23a51a2feab3162c4974c36",
  "123b18c58a12bfbbf3fa6280fb5a1245197266a973a43819aca64670879b1ee7",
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

    // 1. Check environment variable from .env.local / Vercel Settings (Strict Case-Sensitive Match)
    const envPasscode = process.env.GDC_SECTION_PASSCODE;
    if (envPasscode && inputTrimmed === envPasscode) {
      return NextResponse.json({ success: true, message: "Access granted." });
    }

    // 2. Check SHA-256 cryptographic hashes (Strict Case-Sensitive Match)
    const inputHash = sha256(inputTrimmed);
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
