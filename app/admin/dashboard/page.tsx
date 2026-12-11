import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { createSupabaseAdminClient } from "@/lib/supabase";
import type { Registration } from "@/lib/registration";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  if (!await isAdminAuthenticated()) redirect("/admin");
  if (!hasSupabaseAdminConfig()) {
    return (
      <main className="center-state">
        <h1>Supabase admin access is not configured.</h1>
        <p>Add the Supabase URL and service-role key to the environment.</p>
      </main>
    );
  }

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select("id, full_name, email, phone, age, gender, camp_name, status, access_token")
    .order("id", { ascending: false });
  if (error) {
    console.error("Could not load admin dashboard:", error.message);
    throw new Error("Registrations could not be loaded. Please try again later.");
  }

  return <AdminDashboard initialRegistrations={data} />;
}
