"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Registration } from "@/lib/registration";

export function AdminDashboard({ initialRegistrations }: { initialRegistrations: Registration[] }) {
  const router = useRouter();
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState<number | null>(null);

  const visibleRegistrations = useMemo(() => {
    const query = search.trim().toLowerCase();
    return registrations.filter((registration) =>
      registration.full_name.toLowerCase().includes(query),
    );
  }, [registrations, search]);

  async function updateStatus(id: number, status: Registration["status"]) {
    setPendingId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "Status could not be updated.");
        return;
      }
      setRegistrations((rows) => rows.map((row) => row.id === id ? { ...row, status } : row));
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setPendingId(null);
    }
  }

  async function deleteRegistration(id: number) {
    if (!window.confirm("Are you sure you want to delete this registration?")) return;
    setPendingId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/registrations/${id}`, { method: "DELETE" });
      const result = await response.json() as { error?: string };
      if (!response.ok) {
        setError(result.error || "Registration could not be deleted.");
        return;
      }
      setRegistrations((rows) => rows.filter((row) => row.id !== id));
    } catch {
      setError("The server could not be reached. Please try again.");
    } finally {
      setPendingId(null);
    }
  }

  async function logout() {
    const response = await fetch("/api/admin/logout", { method: "POST" });
    if (!response.ok) {
      setError("Could not sign out. Please try again.");
      return;
    }
    router.push("/admin");
  }

  const count = (status: Registration["status"]) =>
    registrations.filter((row) => row.status === status).length;

  return (
    <main className="dashboard">
      <div className="dashboard-top">
        <div>
          <h1>Health Camp Dashboard</h1>
          <p>Manage patient registrations and health camp applications.</p>
        </div>
        <button className="button button-secondary" onClick={logout} type="button">Sign out</button>
      </div>
      {error && <p className="alert" role="alert">{error}</p>}
      <section aria-label="Registration totals" className="stats-grid">
        <div className="stat-card"><span>Total registrations</span><strong>{registrations.length}</strong></div>
        <div className="stat-card"><span>Approved</span><strong>{count("Approved")}</strong></div>
        <div className="stat-card"><span>Pending</span><strong>{count("Pending")}</strong></div>
        <div className="stat-card"><span>Rejected</span><strong>{count("Rejected")}</strong></div>
      </section>
      <section className="panel table-panel">
        <h2>Patient registrations</h2>
        <label className="sr-only" htmlFor="registration-search">Search by patient name</label>
        <input
          className="search-input"
          id="registration-search"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by patient name..."
          value={search}
        />
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Full name</th><th>Email</th><th>Phone</th><th>Age</th>
                <th>Gender</th><th>Health camp</th><th>Status</th><th>Update</th><th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {visibleRegistrations.map((registration) => (
                <tr key={registration.id}>
                  <td><Link href={`/registration/${registration.id}`}>{registration.id}</Link></td>
                  <td>{registration.full_name}</td>
                  <td>{registration.email}</td>
                  <td>{registration.phone}</td>
                  <td>{registration.age}</td>
                  <td>{registration.gender}</td>
                  <td>{registration.camp_name}</td>
                  <td>{registration.status}</td>
                  <td>
                    <form onSubmit={(event) => event.preventDefault()}>
                      <label className="sr-only" htmlFor={`status-${registration.id}`}>Status</label>
                      <select
                        disabled={pendingId === registration.id}
                        id={`status-${registration.id}`}
                        onChange={(event) => void updateStatus(
                          registration.id,
                          event.target.value as Registration["status"],
                        )}
                        value={registration.status}
                      >
                        <option>Pending</option><option>Approved</option><option>Rejected</option>
                      </select>
                    </form>
                  </td>
                  <td>
                    <button
                      className="small-button small-danger"
                      disabled={pendingId === registration.id}
                      onClick={() => void deleteRegistration(registration.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {visibleRegistrations.length === 0 && (
                <tr><td colSpan={10} style={{ textAlign: "center", padding: 28 }}>
                  {registrations.length === 0 ? "No patient registrations found." : "No matching registrations."}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      <p style={{ textAlign: "center", color: "var(--muted)", marginTop: 24 }}>
        © 2026 Smart Community Health Camp Management System
      </p>
    </main>
  );
}
