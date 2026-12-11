import { notFound } from "next/navigation";
import { RegistrationSlip } from "@/components/registration-slip";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase";
import type { Registration } from "@/lib/registration";

export const dynamic = "force-dynamic";

export default async function RegistrationSlipPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(token)) {
    notFound();
  }
  if (!hasSupabaseAdminConfig()) {
    return (
      <main className="center-state">
        <h1>Registration lookup is not configured.</h1>
        <p>Add the Supabase URL and service-role key to the environment.</p>
      </main>
    );
  }

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select("id, full_name, email, phone, age, gender, camp_name, status, access_token")
    .eq("access_token", token)
    .maybeSingle();

  if (error) {
    console.error("Could not load registration slip:", error.message);
    throw new Error("Could not load this registration. Please try again later.");
  }
  if (!data) notFound();

  return <RegistrationSlip registration={data} />;
}
