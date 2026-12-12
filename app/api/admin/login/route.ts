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
      { error: "Admin login is not configured. Set ADMIN_PASSWORD and SESSION_SECRET." },
      { status: 503 },
    );
  }

  const contentType = request.headers.get("content-type") || "";
  const isFormSubmission = contentType.includes("application/x-www-form-urlencoded")
    || contentType.includes("multipart/form-data");
  let credentials: unknown;
  try {
    if (contentType.includes("application/json")) {
      credentials = await request.json();
    } else if (isFormSubmission) {
      const formData = await request.formData();
      credentials = {
        username: formData.get("username"),
        password: formData.get("password"),
      };
    } else {
      return NextResponse.json({ error: "Unsupported login request." }, { status: 415 });
    }
  } catch {
    if (isFormSubmission) {
      return NextResponse.redirect(new URL("/admin?error", request.url), 303);
    }
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }

  if (
    typeof credentials !== "object" ||
    credentials === null ||
    !("username" in credentials) ||
    !("password" in credentials) ||
    typeof credentials.username !== "string" ||
    !credentials.username.trim() ||
    typeof credentials.password !== "string"
  ) {
    return NextResponse.json({ error: "Enter a username and password." }, { status: 400 });
  }

  const valid = matchesSecret(credentials.password, process.env.ADMIN_PASSWORD!);
  if (!valid) {
    if (isFormSubmission) {
      return NextResponse.redirect(new URL("/admin?error", request.url), 303);
    }
    return NextResponse.json({ error: "Invalid username or password." }, { status: 401 });
  }

  const session = await getAdminSession();
  session.isAdmin = true;
  await session.save();
  if (isFormSubmission) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url), 303);
  }
  return NextResponse.json({ ok: true });
}
