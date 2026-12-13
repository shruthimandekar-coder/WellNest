import { PortalEmptyState } from "@/components/portal-empty-state";

export default function PatientMessagesPage() {
  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">INBOX</span>
        <h2>Messages</h2>
        <p>Patient-to-staff messaging is not currently available in WellNest.</p>
      </section>
      <section className="portal-panel">
        <PortalEmptyState icon="message" title="No in-app inbox available">
          WellNest does not yet support incoming messages, replies, or read receipts. The notification control links here and does not imply unread messages.
        </PortalEmptyState>
      </section>
    </>
  );
}
