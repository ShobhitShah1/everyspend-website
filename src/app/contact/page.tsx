import type { Metadata } from "next";
import Link from "next/link";
import { ContactFormCard } from "@/components/ContactFormCard";
import { SupportShell } from "@/components/SupportShell";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact EverySpend with questions, feedback, or support requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SupportShell
      currentPath="/contact"
      eyebrow="Contact"
      title="Say hello."
      description="Questions, feedback, or support requests."
    >
      <div className="contact-layout">
        <ContactFormCard />

        <aside className="contact-aside">
          <div className="aside-section">
            <span className="card-kicker">Email</span>
            <h2>Write directly</h2>
            <p>Reach our support inbox anytime.</p>
            <a className="inline-email-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="aside-section">
            <span className="card-kicker">Support Tip</span>
            <h3>What to include</h3>
            <p>
              Share your app version and Android device model. Do not send account numbers or
              balances.
            </p>
          </div>

          <div className="aside-links">
            <Link className="text-link" href="/delete-account">
              Delete Account
            </Link>
            <Link className="text-link" href="/privacy">
              Privacy Policy
            </Link>
          </div>
        </aside>
      </div>
    </SupportShell>
  );
}
