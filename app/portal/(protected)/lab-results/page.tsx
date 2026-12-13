import { PortalEmptyState } from "@/components/portal-empty-state";

export default function PatientLabResultsPage() {
  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">LABORATORY</span>
        <h2>Lab results</h2>
        <p>View test reports only when a verified report has been added to your account.</p>
      </section>
      <section className="portal-panel">
        <PortalEmptyState icon="chart" title="Lab results are not available">
          WellNest does not currently store laboratory reports or result statuses.
        </PortalEmptyState>
      </section>
    </>
  );
}
