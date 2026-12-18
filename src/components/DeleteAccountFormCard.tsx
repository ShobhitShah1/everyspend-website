"use client";

import { useState } from "react";
import { Check, CheckCircle2, Mail, RotateCcw } from "lucide-react";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import { CONTACT_EMAIL } from "@/lib/site";

type DeletionScope = "full-account" | "cloud-data-only";

type DeleteAccountFormState = {
  name: string;
  email: string;
  scope: DeletionScope;
  reason: string;
  details: string;
  confirmed: boolean;
};

type SubmittedRequest = {
  referenceId: string;
  email: string;
  name: string;
  scopeLabel: string;
  reason: string;
  details: string;
  submittedAt: string;
};

const SCOPE_OPTIONS: SelectOption[] = [
  {
    value: "full-account",
    label: "Delete account & all cloud data",
  },
  {
    value: "cloud-data-only",
    label: "Delete cloud-synced data only",
  },
];

const REASON_OPTIONS: SelectOption[] = [
  { value: "No longer using EverySpend", label: "No longer using EverySpend" },
  { value: "Privacy or data preference", label: "Privacy or data preference" },
  { value: "Switching devices", label: "Switching devices" },
  { value: "Created account by mistake", label: "Created account by mistake" },
  { value: "Other", label: "Other" },
];

const SCOPE_LABELS: Record<DeletionScope, string> = {
  "full-account": "Delete my EverySpend account and all cloud-synced data",
  "cloud-data-only": "Delete cloud-synced profile data only (keep local app access)",
};

const INITIAL_STATE: DeleteAccountFormState = {
  name: "",
  email: "",
  scope: "full-account",
  reason: "",
  details: "",
  confirmed: false,
};

function createReferenceId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `ES-DEL-${year}-${randomDigits}`;
}

export function DeleteAccountFormCard() {
  const [form, setForm] = useState<DeleteAccountFormState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const safeEmail = form.email.trim();
    const safeName = form.name.trim();
    const safeDetails = form.details.trim();

    if (!safeEmail || !safeEmail.includes("@")) {
      setErrorMessage("Please enter the email address associated with your EverySpend account.");
      return;
    }

    if (!form.confirmed) {
      setErrorMessage("Please confirm that you understand the 30–90 business day deletion process.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    // Simulated request flow for static Play Console account deletion page.
    await new Promise((resolve) => setTimeout(resolve, 450));

    setSubmitted({
      referenceId: createReferenceId(),
      email: safeEmail,
      name: safeName,
      scopeLabel: SCOPE_LABELS[form.scope],
      reason: form.reason || "Not specified",
      details: safeDetails,
      submittedAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    });
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setSubmitted(null);
    setErrorMessage("");
  };

  if (submitted) {
    const mailSubject = encodeURIComponent(
      `Account Deletion Request (${submitted.referenceId}) - EverySpend`
    );
    const mailBody = encodeURIComponent(
      [
        "Hello EverySpend Support,",
        "",
        "Please process my EverySpend account deletion request:",
        `Reference ID: ${submitted.referenceId}`,
        `Account Email: ${submitted.email}`,
        ...(submitted.name ? [`Name: ${submitted.name}`] : []),
        `Request Type: ${submitted.scopeLabel}`,
        `Reason: ${submitted.reason}`,
        ...(submitted.details ? [`Details: ${submitted.details}`] : []),
        "",
        "I understand that account deletion takes approximately 30–90 business days to complete.",
      ].join("\n")
    );

    return (
      <div className="open-form delete-confirmation" role="status" aria-live="polite">
        <div className="confirmation-status">
          <CheckCircle2 size={17} aria-hidden="true" />
          <span>Request logged · {submitted.referenceId}</span>
        </div>

        <div className="contact-form-heading">
          <h2>Request submitted.</h2>
          <p>
            Logged for <strong>{submitted.email}</strong> on {submitted.submittedAt}. Deletion takes{" "}
            <strong>30–90 business days</strong>.
          </p>
        </div>

        <dl className="editorial-list">
          <div className="editorial-row">
            <dt>Reference</dt>
            <dd>{submitted.referenceId}</dd>
          </div>
          <div className="editorial-row">
            <dt>Email</dt>
            <dd>{submitted.email}</dd>
          </div>
          <div className="editorial-row">
            <dt>Scope</dt>
            <dd>{submitted.scopeLabel}</dd>
          </div>
          <div className="editorial-row">
            <dt>Timeline</dt>
            <dd>30–90 business days</dd>
          </div>
        </dl>

        <div className="confirmation-next">
          <p>
            Please also send your deletion request to{" "}
            <a
              className="inline-email-link"
              href={`mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`}
            >
              {CONTACT_EMAIL}
            </a>{" "}
            from your account email to verify ownership.
          </p>
          <div className="confirmation-actions">
            <a
              className="contact-submit"
              href={`mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email {CONTACT_EMAIL}</span>
            </a>
            <button type="button" onClick={handleReset} className="ghost-action">
              <RotateCcw size={14} aria-hidden="true" />
              <span>New request</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="open-form">
      <div className="contact-form-heading">
        <h2>Request deletion</h2>
        <p>
          Submit your email below or write to{" "}
          <a
            className="inline-email-link"
            href={`mailto:${CONTACT_EMAIL}?subject=Account%20Deletion%20Request%20-%20EverySpend`}
          >
            {CONTACT_EMAIL}
          </a>
          . Takes <strong>30–90 business days</strong>.
        </p>
      </div>

      <form className="editorial-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid-two">
          <label className="form-field">
            <span className="field-label">Account Email</span>
            <input
              required
              type="email"
              autoComplete="email"
              name="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              disabled={isSubmitting}
              placeholder="you@email.com"
              className="form-line"
            />
          </label>

          <label className="form-field">
            <span className="field-label">
              Full Name <span className="field-optional">(optional)</span>
            </span>
            <input
              type="text"
              autoComplete="name"
              name="name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              disabled={isSubmitting}
              placeholder="Your name"
              className="form-line"
            />
          </label>
        </div>

        <div className="form-grid-two">
          <SelectField
            label="Deletion Scope"
            value={form.scope}
            options={SCOPE_OPTIONS}
            disabled={isSubmitting}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, scope: value as DeletionScope }))
            }
          />

          <SelectField
            label="Reason"
            optional
            value={form.reason}
            placeholder="Select a reason"
            options={REASON_OPTIONS}
            disabled={isSubmitting}
            onChange={(value) => setForm((prev) => ({ ...prev, reason: value }))}
          />
        </div>

        <label className="form-field">
          <span className="field-label">
            Additional Notes <span className="field-optional">(optional)</span>
          </span>
          <textarea
            name="details"
            rows={3}
            value={form.details}
            onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
            disabled={isSubmitting}
            placeholder="Optional notes (please do not include bank account numbers or passwords)."
            className="form-line form-line-area"
          />
        </label>

        <label className="consent-row">
          <input
            type="checkbox"
            checked={form.confirmed}
            onChange={(e) => setForm((prev) => ({ ...prev, confirmed: e.target.checked }))}
            disabled={isSubmitting}
            className="consent-native"
          />
          <span className={`consent-indicator ${form.confirmed ? "is-checked" : ""}`} aria-hidden="true">
            {form.confirmed ? <Check size={12} strokeWidth={2.75} /> : null}
          </span>
          <span className="consent-copy">
            I understand that permanent account deletion cannot be undone and takes approximately{" "}
            <strong>30–90 business days</strong> to process.
          </span>
        </label>

        {errorMessage ? (
          <p role="alert" className="form-status is-error">
            {errorMessage}
          </p>
        ) : null}

        <button type="submit" disabled={isSubmitting} className="contact-submit">
          {isSubmitting ? "Submitting request..." : "Submit deletion request"}
        </button>
      </form>
    </div>
  );
}
