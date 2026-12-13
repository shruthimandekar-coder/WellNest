import { PortalEmptyState } from "@/components/portal-empty-state";

export default function PatientBillingPage() {
  return (
    <>
      <section className="portal-page-intro">
        <span className="portal-eyebrow">PAYMENTS</span>
        <h2>Billing</h2>
        <p>WellNest health camp registrations do not currently include billing records.</p>
      </section>
      <section className="portal-panel">
        <PortalEmptyState icon="wallet" title="No billing information available">
          Billing and payment tracking are not supported. No charges or payment history are shown.
        </PortalEmptyState>
      </section>
    </>
  );
}
