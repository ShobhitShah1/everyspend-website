import type { Metadata } from "next";
import Link from "next/link";
import { DeleteAccountFormCard } from "@/components/DeleteAccountFormCard";
import { SupportShell } from "@/components/SupportShell";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete Account",
  alternates: { canonical: "/delete-account" },
  description:
    "Request deletion of your EverySpend account and cloud data. Processing takes 30–90 business days.",
};

export default function DeleteAccountPage() {
  return (
    <SupportShell
      currentPath="/delete-account"
      eyebrow="Account Deletion"
      title="Delete your account."
      description="Request permanent removal of your EverySpend account and cloud data."
      meta="Processing time: 30–90 business days"
    >
      <div className="contact-layout">
        <DeleteAccountFormCard />

        <aside className="contact-aside">
          <div className="aside-section">
            <span className="card-kicker">Email Request</span>
            <h2>Mail us directly</h2>
            <p>Send a deletion request from your registered account email.</p>
            <a
              className="inline-email-link"
              href={`mailto:${CONTACT_EMAIL}?subject=Account%20Deletion%20Request%20-%20EverySpend`}
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="aside-section">
            <span className="card-kicker">Timeline</span>
            <h3>30–90 business days</h3>
            <p>
              After verifying your email, your cloud profile and synced metadata are permanently
              deleted within 30–90 business days.
            </p>
          </div>

          <div className="aside-section">
            <span className="card-kicker">Device &amp; Billing</span>
            <h3>Local data &amp; Play Store</h3>
            <p>
              Clear device records anytime in <strong>Settings &gt; Reset EverySpend</strong>.
              Cancel active Pro plans in Google Play Store.
            </p>
          </div>

          <div className="aside-links">
            <Link className="text-link" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="text-link" href="/contact">
              Contact Support
            </Link>
          </div>
        </aside>
      </div>
    </SupportShell>
  );
}
