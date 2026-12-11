import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { hasSupabaseAdminConfig } from "@/lib/env";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { createSupabaseAdminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function RegistrationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!await isAdminAuthenticated()) redirect("/admin");
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  if (!hasSupabaseAdminConfig()) {
    return (
      <main className="center-state">
        <h1>Supabase admin access is not configured.</h1>
      </main>
    );
  }

  const { data, error } = await createSupabaseAdminClient()
    .from("register")
    .select("id, full_name, email, phone, age, gender, camp_name, status")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("Could not load registration details:", error.message);
    throw new Error("Registration details could not be loaded.");
  }
  if (!data) notFound();

  return (
    <main className="form-shell">
      <h1>Digital registration details</h1>
      <div className="detail-list">
        <p><strong>Registration ID:</strong>{data.id}</p>
        <p><strong>Patient name:</strong>{data.full_name}</p>
        <p><strong>Email:</strong>{data.email}</p>
        <p><strong>Phone:</strong>{data.phone}</p>
        <p><strong>Age:</strong>{data.age}</p>
        <p><strong>Gender:</strong>{data.gender}</p>
        <p><strong>Health camp:</strong>{data.camp_name}</p>
        <p><strong>Status:</strong>{data.status}</p>
      </div>
      <Link className="button" href="/admin/dashboard">Back to dashboard</Link>
    </main>
  );
}
