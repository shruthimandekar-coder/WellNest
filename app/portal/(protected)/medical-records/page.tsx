import { PortalEmptyState } from "@/components/portal-empty-state";

export default function PatientMedicalRecordsPage() {
  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">YOUR DOCUMENTS</span>
        <h2>Medical records</h2>
        <p>Clinical documents are not currently stored in WellNest.</p>
      </section>
      <section className="portal-panel">
        <PortalEmptyState icon="document" title="No medical documents available">
          WellNest currently stores health camp registrations only. Registration slips are available from your linked camp booking details.
        </PortalEmptyState>
      </section>
    </>
  );
}
