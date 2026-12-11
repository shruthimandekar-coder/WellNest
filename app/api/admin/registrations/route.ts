import { NextResponse } from "next/server";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { jsonError } from "@/lib/http";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { createSupabaseAdminClient } from "@/lib/supabase";

export async function GET() {
  if (!await isAdminAuthenticated()) return jsonError("Admin login required.", 401);
  if (!hasSupabaseAdminConfig()) return jsonError("Supabase admin access is not configured.", 503);

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select("id, full_name, email, phone, age, gender, camp_name, status, access_token")
    .order("id", { ascending: false });

  if (error) {
    console.error("Could not load admin registrations:", error.message);
    return jsonError("Registrations could not be loaded. Please try again later.", 500);
  }
  return NextResponse.json({ registrations: data });
}
