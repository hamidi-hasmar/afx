import { NextRequest } from "next/server";
import { ApiError } from "@/services/ApiError";
import { generateMfaCode } from "@/services/verifyMfa";
import { dB } from "@/services/TemporaryData";

const secretKey = process.env.SECRET_KEY || "123asdf";

export async function POST(req: NextRequest) {
  try {
    const { username, code } = await req.json();
    if (!username || !code) {
      throw new ApiError("username and code are required", 400);
    }

    const user = dB.find((u) => u.username === username);
    if (!user) {
      throw new ApiError("User not found", 404);
    }

    const now = Date.now();
    const expiresAt = (user.mfaIssuedAt || 0) + 60 * 1000; // valid 60s
    const attempts = user.mfaAttempts || 0;

    if (attempts >= 3) throw new ApiError("Too many attempts", 429);

    if (!user.mfaCode || now > expiresAt) {
      throw new ApiError("MFA code expired. Please generate a new code.", 401);
    }

    if (user.mfaCode !== code) {
      user.mfaAttempts = attempts + 1;
      throw new ApiError(`Invalid code. Attempts left: ${2 - attempts}`, 401);
    }

    if (user.mfaCode === code) {
      user.mfaCode = undefined;
      user.mfaAttempts = 0;
      const sessionData = JSON.stringify({ username: user.username });
      return new Response(
        JSON.stringify({ message: "MFA verified successfully" }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Set-Cookie": `session=${encodeURIComponent(
              sessionData
            )}; HttpOnly; Path=/; Max-Age=3600; SameSite=Strict; Secure`,
          },
        }
      );
    }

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
