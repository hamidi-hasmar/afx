import { ApiError } from "@/services/ApiError";
import { dB } from "@/services/TemporaryData";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "SUPER_SECRET_KEY";
const JWT_EXPIRES_IN = "1h";

export async function POST(req: Request) {
  try {
    const { username, hashedPassword, secureWord } = await req.json();
    if (!hashedPassword) {
      throw new ApiError("password is required", 400);
    }

    const existingUser = dB.find((item) => item.username === username);
    if (existingUser) {
      const now = Date.now();
      const expiresAt = existingUser?.timestamp + 60 * 1000;

      if (existingUser.secureWord !== secureWord) {
        throw new ApiError("Invalid secure word", 401);
      }

      if (expiresAt < now) {
        throw new ApiError("Secure word has expired", 401);
      }

      dB.map((item) =>
        item.username === username ? { ...item, hashedPassword } : item
      );
    }

    const payload = {
      username,
      hashedPassword,
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    return new Response(JSON.stringify({ message: "Logged in successfully" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": `token=${token}; HttpOnly; Path=/; Max-Age=3600; SameSite=Strict; Secure`,
      },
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
