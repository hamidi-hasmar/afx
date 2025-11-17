// app/api/mfa/generate/route.ts
import { NextRequest, NextResponse } from "next/server";
import { dB } from "@/services/TemporaryData";
import { generateMfaCode } from "@/services/verifyMfa";
import { ApiError } from "@/services/ApiError";

const secretKey = process.env.SECRET_KEY || "123asdf";

export async function POST(req: NextRequest) {
  try {
    const { username } = await req.json();
    if (!username) return new ApiError("Username required", 400);

    const user = dB.find((u) => u.username === username);
    if (!user) return new ApiError("User not found", 404);

    const mfaCode = generateMfaCode(secretKey);
    const now = Date.now();

    user.mfaCode = mfaCode;
    user.mfaIssuedAt = now;
    user.mfaAttempts = 0;

    return new Response(JSON.stringify({ mfaCode }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: error.statusCode,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
