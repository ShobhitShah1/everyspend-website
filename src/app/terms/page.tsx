import type { Metadata } from "next";
import Link from "next/link";
import { SupportShell } from "@/components/SupportShell";
import { CONTACT_EMAIL } from "@/lib/site";

type TermsSection = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  points: string[];
};

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "license",
    tag: "Use & Eligibility",
    title: "Acceptance & License",
    summary:
      "By downloading or using EverySpend (com.holdmint), you agree to these Terms and our Privacy Policy.",
    points: [
      "You receive a personal, non-transferable license to track expenses, budgets, goals, split bills, and reminders.",
      "You must be legally eligible in your jurisdiction and agree not to reverse-engineer, disrupt, or abuse app services or AI endpoints.",
    ],
  },
  {
    id: "permissions",
    tag: "Permissions",
    title: "Optional Device Access",
    summary:
      "SMS, camera, photo library, and notification permissions are optional and controlled by you.",
    points: [
      "SMS access is used solely for on-device transaction detection; camera/photos are used only for receipt scanning.",
      "You can revoke any permission anytime in Android settings without losing manual tracking.",
    ],
  },
  {
    id: "subscriptions",
    tag: "Billing & Trials",
    title: "EverySpend Pro & Google Play",
    summary:
      "Paid plans and free trials are processed exclusively through Google Play Billing.",
    points: [
      "Subscriptions renew automatically unless canceled at least 24 hours before the end of the current period in Google Play Store > Payments & subscriptions.",
      "Pricing, localized taxes, and refund requests are governed by Google Play’s billing terms.",
    ],
  },
  {
    id: "disclaimer",
    tag: "Disclaimers",
    title: "AI, OCR & Financial Disclaimer",
    summary:
      "EverySpend is an informational tracking utility, not a licensed financial, tax, accounting, or legal advisor.",
    points: [
      "On-device SMS parsing, receipt OCR, currency rates, and EverySpend AI outputs may contain inaccuracies—always verify entries yourself.",
      "You remain solely responsible for your financial decisions, tax filings, and record backups.",
    ],
  },
  {
    id: "data-termination",
    tag: "Data & Deletion",
    title: "Ownership, Account Deletion & Liability",
    summary:
      "You own the data you store in EverySpend. Deleting the app or resetting removes unbacked local records.",
    points: [
      "Cloud account deletion takes 30–90 business days after email verification and does not automatically cancel active Google Play subscriptions.",
      "To the maximum extent permitted by law, EverySpend is provided “as is” without liability for device loss, data loss, or third-party service outages.",
      "We may update features or these terms over time; continued use after updates constitutes acceptance.",
    ],
  },
];

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
  description:
    "EverySpend (com.holdmint) Terms of Service: license, optional permissions, Google Play subscriptions, AI/OCR disclaimers, and liability.",
};

export default function TermsPage() {
  return (
    <SupportShell
      currentPath="/terms"
      eyebrow="Terms of Service"
      title="Clear terms."
      description="Terms governing your use of EverySpend (com.holdmint), optional permissions, Google Play subscriptions, and data ownership."
      meta="Effective December 18, 2026"
    >
      <div className="privacy-layout">
        <nav className="policy-index" aria-label="Terms sections">
          {TERMS_SECTIONS.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{section.title}</strong>
            </a>
          ))}
        </nav>

        <div className="policy-content">
          {TERMS_SECTIONS.map((section, index) => (
            <article key={section.id} id={section.id} className="policy-section">
              <span className="policy-tag">
                {String(index + 1).padStart(2, "0")} · {section.tag}
              </span>
              <h2>{section.title}</h2>
              <p className="policy-summary">{section.summary}</p>
              <ul className="policy-list">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="policy-closing">
            <h2>Questions about these terms?</h2>
            <p>
              Reach out to{" "}
              <a className="inline-email-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <div className="note-actions">
              <Link className="note-button" href="/contact">
                Contact support
              </Link>
              <Link className="text-link" href="/privacy">
                Privacy Policy
              </Link>
              <Link className="text-link" href="/delete-account">
                Delete account
              </Link>
            </div>
          </article>
        </div>
      </div>
    </SupportShell>
  );
}
