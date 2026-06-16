import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const DELINDA_AUTH_URL = "https://auth.delinda.site";
const SERVICE_ID = "fba6a96c-175e-4e7c-ba34-4ef5a6be38e2";
const SECRET_KEY = "c78c0244d60b09c43cba5f8770eebd773a8342d1906ee5fadd0d76ffb4132021";

function decrypt(payload: string): Record<string, unknown> {
  const [ivHex, authTagHex, encryptedHex] = payload.split(":");
  const key = Buffer.from(SECRET_KEY, "hex");
  const iv = Buffer.from(ivHex, "hex");
  const authTag = Buffer.from(authTagHex, "hex");
  const encryptedText = Buffer.from(encryptedHex, "hex");

  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);
  let decrypted = decipher.update(encryptedText, undefined, "utf8");
  decrypted += decipher.final("utf8");
  return JSON.parse(decrypted);
}

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token) {
      return NextResponse.json({ error: "Missing token" }, { status: 400 });
    }

    // Exchange token for encrypted user data
    const res = await fetch(`${DELINDA_AUTH_URL}/v1/user-data`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });

    const data = await res.json();

    if (!res.ok || !data.data) {
      return NextResponse.json({ error: data.error || "Token exchange failed" }, { status: 401 });
    }

    // Decrypt the user data
    const user = decrypt(data.data) as {
      id: string;
      username: string;
      emailAddress?: string;
    };

    return NextResponse.json({
      user_id: user.id,
      username: user.username || user.emailAddress || "Unknown",
    });
  } catch (err) {
    return NextResponse.json({ error: "Exchange failed" }, { status: 500 });
  }
}
