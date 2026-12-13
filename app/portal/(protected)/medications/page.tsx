import { PortalEmptyState } from "@/components/portal-empty-state";

export default function PatientMedicationsPage() {
  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">MEDICATIONS</span>
        <h2>Medications</h2>
        <p>View medication information only when it has been added by an authorized source.</p>
      </section>
      <section className="portal-panel">
        <PortalEmptyState icon="pill" title="Medication records are not available">
          WellNest does not currently store or issue prescriptions. No medication details or recommendations are displayed here.
        </PortalEmptyState>
      </section>
    </>
  );
}
