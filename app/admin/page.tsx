import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { isAdminAuthenticated } from "@/lib/admin-session";
import { hasAdminConfig } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthenticated()) redirect("/admin/dashboard");
  const params = await searchParams;

  return <AdminLoginForm configured={hasAdminConfig()} initialError={Boolean(params.error)} />;
}
