import type { Metadata } from "next";
import Link from "next/link";
import { SupportShell } from "@/components/SupportShell";
import { CONTACT_EMAIL } from "@/lib/site";

type PrivacySection = {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
};

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: "overview",
    tag: "Overview & Scope",
    title: "Local-First Storage",
    description:
      "This policy applies to the EverySpend Android application (com.holdmint) and website. Your core financial ledger lives locally on your device in MMKV storage.",
    points: [
      "Accounts, balances, transactions, categories, budgets, savings goals, reminders, and split bills are stored locally on your hardware.",
      "Core expense tracking works offline without creating an account.",
    ],
  },
  {
    id: "permissions",
    tag: "Device Permissions",
    title: "SMS, Camera, Photos & Notifications",
    description:
      "All sensitive permissions are optional and can be denied or revoked anytime in Android Settings.",
    points: [
      "SMS (READ_SMS, RECEIVE_SMS): Used solely for on-device bank transaction parsing. You review entries before import; raw SMS messages are never uploaded or sold.",
      "Camera & Photos: Used only when scanning or attaching receipts. Text recognition runs on-device, and receipt images remain on your phone.",
      "Notifications (POST_NOTIFICATIONS): Used strictly for bill reminders, recurring alerts, and budget notifications you enable.",
    ],
  },
  {
    id: "account-sync",
    tag: "Auth & Billing",
    title: "Google Sign-In, Sync & Subscriptions",
    description:
      "Signing in or upgrading to EverySpend Pro connects only the minimal data required to operate your account and entitlements.",
    points: [
      "Google Sign-In & Supabase: Syncs your name, email, user ID, and Pro/VIP status over encrypted HTTPS/TLS.",
      "Google Play & RevenueCat: Validates EverySpend Pro subscriptions and purchases. We receive entitlement status and app user IDs, never your card details.",
    ],
  },
  {
    id: "ai-services",
    tag: "AI & Network",
    title: "EverySpend AI & Third-Party SDKs",
    description:
      "Optional network features transmit only the data necessary to fulfill your request.",
    points: [
      "EverySpend AI: Sends your prompt and minimal financial summary context over TLS to our inference proxy (Cloudflare / Groq). Bank logins and your full SMS inbox are never shared.",
      "Exchange Rates & App Updates: Standard HTTPS requests fetch currency rates and Google Play update availability without personal financial records.",
    ],
  },
  {
    id: "advertising",
    tag: "Advertising",
    title: "Google AdMob & Sponsors",
    description:
      "Free accounts display Google AdMob ads and curated sponsor cards. Upgrading to EverySpend Pro removes all ads.",
    points: [
      "Google AdMob may collect device identifiers (such as Android Advertising ID), IP address, crash/diagnostic data, and ad interactions under Google’s Privacy Policy.",
      "We never sell, rent, or broker your personal financial ledger to advertisers or data brokers.",
    ],
  },
  {
    id: "retention-deletion",
    tag: "Retention & Deletion",
    title: "Data Retention, Erasure & Children",
    description:
      "You control your local and cloud data at all times. EverySpend is not directed at children under 13 (or the minimum age in your region).",
    points: [
      "Local Reset: Erase all on-device data immediately via Settings > Reset EverySpend or by uninstalling the app.",
      "Account Deletion: Prepare an email on our Delete Account page and send it from your registered account email, or email everyspendapp@gmail.com directly. Verified cloud deletions complete within 30–90 business days (statutory billing/tax logs may be retained in anonymized form).",
      "Policy Updates: Changes are posted on this page with an updated effective date.",
    ],
  },
];

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description:
    "EverySpend (com.holdmint) privacy policy: local-first MMKV storage, optional SMS & camera permissions, Google Sign-In, RevenueCat, AdMob, AI, and 30–90 business day account deletion.",
};

export default function PrivacyPage() {
  return (
    <SupportShell
      currentPath="/privacy"
      eyebrow="Privacy Policy"
      title="Your data stays yours."
      description="How EverySpend (com.holdmint) handles local records, optional permissions, third-party services, ads, and account deletion."
      meta="Effective December 18, 2026"
    >
      <div className="privacy-layout">
        <nav className="policy-index" aria-label="Privacy policy sections">
          {PRIVACY_SECTIONS.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{section.title}</strong>
            </a>
          ))}
        </nav>

        <div className="policy-content">
          {PRIVACY_SECTIONS.map((section, index) => (
            <article key={section.id} id={section.id} className="policy-section">
              <span className="policy-tag">
                {String(index + 1).padStart(2, "0")} · {section.tag}
              </span>
              <h2>{section.title}</h2>
              <p className="policy-summary">{section.description}</p>
              <ul className="policy-list">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="policy-closing">
            <h2>Privacy contact &amp; deletion requests</h2>
            <p>
              Contact{" "}
              <a className="inline-email-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>{" "}
              for privacy questions or to request account deletion. Our Delete Account page can prepare the email for you to send.
            </p>
            <div className="note-actions">
              <Link className="note-button" href="/delete-account">
                Delete account
              </Link>
              <Link className="text-link" href="/terms">
                Terms of Service
              </Link>
              <Link className="text-link" href="/contact">
                Contact support
              </Link>
            </div>
          </article>
        </div>
      </div>
    </SupportShell>
  );
}
