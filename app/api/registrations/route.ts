import { NextResponse } from "next/server";
import { requireSameOrigin } from "@/lib/http";
import { hasSupabasePublicConfig } from "@/lib/env";
import { registrationSchema } from "@/lib/registration";
import { createSupabasePublicClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  if (!hasSupabasePublicConfig()) {
    return NextResponse.json(
      { error: "Registration is not configured yet. Add the Supabase URL and publishable key." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "The submitted form is not valid JSON." }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message || "Please check the registration details.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const accessToken = crypto.randomUUID();
  const { error } = await createSupabasePublicClient()
    .from("register")
    .insert({
      ...parsed.data,
      access_token: accessToken,
      status: "Pending",
    });

  if (error) {
    console.error("Could not save health camp registration:", error.message);
    return NextResponse.json(
      { error: "Your registration could not be saved. Please try again later." },
      { status: 500 },
    );
  }

  return NextResponse.json({ access_token: accessToken }, { status: 201 });
}
