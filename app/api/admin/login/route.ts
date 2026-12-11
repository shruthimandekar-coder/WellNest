import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-session";
import { hasAdminConfig } from "@/lib/env";
import { requireSameOrigin } from "@/lib/http";

function matchesSecret(input: string, expected: string) {
  const inputBuffer = Buffer.from(input);
  const expectedBuffer = Buffer.from(expected);
  return inputBuffer.length === expectedBuffer.length && timingSafeEqual(inputBuffer, expectedBuffer);
}

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  if (!hasAdminConfig()) {
    return NextResponse.json(
      { error: "Admin login is not configured. Set ADMIN_USERNAME, ADMIN_PASSWORD, and SESSION_SECRET." },
      { status: 503 },
    );
  }

  let credentials: unknown;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }

  if (
    typeof credentials !== "object" ||
    credentials === null ||
    !("username" in credentials) ||
    !("password" in credentials) ||
    typeof credentials.username !== "string" ||
    typeof credentials.password !== "string"
  ) {
    return NextResponse.json({ error: "Enter a username and password." }, { status: 400 });
  }

  const valid = matchesSecret(credentials.username, process.env.ADMIN_USERNAME!)
    && matchesSecret(credentials.password, process.env.ADMIN_PASSWORD!);
  if (!valid) {
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const session = await getAdminSession();
  session.isAdmin = true;
  await session.save();
  return NextResponse.json({ ok: true });
}
