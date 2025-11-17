import { ApiError } from "@/services/ApiError";
import CryptoJS from "crypto-js";
import { dB } from "@/services/TemporaryData";

export async function POST(req: Request) {
  try {
    const { username } = await req.json();
    if (!username) throw new ApiError("username is required", 400);

    const now = Date.now();
    const existingUser = dB.find((item) => item.username === username);

    if (existingUser) {
      const diff = now - existingUser.issuedAt;
      if (diff < 10 * 1000) {
        throw new ApiError(
          `Please wait ${Math.ceil((10000 - diff) / 1000)} seconds`,
          429
        );
      }
    }

    const timestamp = Date.now();
    const combined = username + timestamp;
    const secretKey = process.env.SECRET_KEY || "123asdf";
    const newSecureWord = CryptoJS.HmacSHA256(combined, secretKey).toString();

    if (existingUser) {
      existingUser.secureWord = newSecureWord;
      existingUser.timestamp = timestamp;
      existingUser.issuedAt = now;
      existingUser.expired = false;
    } else {
      dB.push({
        username,
        hashedPassword: "",
        timestamp,
        secureWord: newSecureWord,
        issuedAt: now,
        expired: false,
      });
    }

    return new Response(
      JSON.stringify({ username, timestamp, secureWord: newSecureWord }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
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
