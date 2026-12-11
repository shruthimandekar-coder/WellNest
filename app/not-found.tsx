import Link from "next/link";

export default function NotFound() {
  return (
    <main className="center-state">
      <h1>Page not found</h1>
      <p>The requested page or registration could not be found.</p>
      <Link className="button" href="/">Return home</Link>
    </main>
  );
}
