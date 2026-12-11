import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-session";
import { hasAdminConfig } from "@/lib/env";
import { requireSameOrigin } from "@/lib/http";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  if (!hasAdminConfig()) {
    return NextResponse.json({ error: "Admin login is not configured." }, { status: 503 });
  }

  const session = await getAdminSession();
  session.destroy();
  return NextResponse.json({ ok: true });
}
