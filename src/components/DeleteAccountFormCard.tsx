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

type PreparedRequest = {
  email: string;
  name: string;
  scopeLabel: string;
  reason: string;
  details: string;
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

export function DeleteAccountFormCard() {
  const [form, setForm] = useState<DeleteAccountFormState>(INITIAL_STATE);
  const [errorMessage, setErrorMessage] = useState("");
  const [prepared, setPrepared] = useState<PreparedRequest | null>(null);

  const handlePrepare = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const safeEmail = form.email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
      setErrorMessage("Please enter the email address associated with your EverySpend account.");
      return;
    }

    if (!form.confirmed) {
      setErrorMessage("Please confirm that you understand the 30–90 business day deletion process.");
      return;
    }

    setErrorMessage("");
    setPrepared({
      email: safeEmail,
      name: form.name.trim(),
      scopeLabel: SCOPE_LABELS[form.scope],
      reason: form.reason || "Not specified",
      details: form.details.trim(),
    });
  };

  const handleEdit = () => {
    setPrepared(null);
    setErrorMessage("");
  };

  if (prepared) {
    const subject = "Account Deletion Request - EverySpend";
    const emailBody = [
      "Hello EverySpend Support,",
      "",
      "Please process my EverySpend account deletion request:",
      `Account Email: ${prepared.email}`,
      ...(prepared.name ? [`Name: ${prepared.name}`] : []),
      `Request Type: ${prepared.scopeLabel}`,
      `Reason: ${prepared.reason}`,
      ...(prepared.details ? [`Details: ${prepared.details}`] : []),
      "",
      "I understand that account deletion takes approximately 30–90 business days after verification.",
    ].join("\n");
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    return (
      <div className="open-form delete-confirmation" role="status" aria-live="polite">
        <div className="confirmation-status">
          <CheckCircle2 size={17} aria-hidden="true" />
          <span>Draft prepared · Not sent</span>
        </div>

        <div className="contact-form-heading">
          <h2>Your email is ready.</h2>
          <p>
            Nothing has been sent yet. Send the prepared email from your registered account email
            so EverySpend Support can verify your request.
          </p>
        </div>

        <dl className="editorial-list">
          <div className="editorial-row">
            <dt>Email</dt>
            <dd>{prepared.email}</dd>
          </div>
          <div className="editorial-row">
            <dt>Scope</dt>
            <dd>{prepared.scopeLabel}</dd>
          </div>
          <div className="editorial-row">
            <dt>After verification</dt>
            <dd>30–90 business days</dd>
          </div>
        </dl>

        <div className="confirmation-next">
          <p>
            Send your request to <a className="inline-email-link" href={mailto}>{CONTACT_EMAIL}</a>.
            If your email app does not open, copy the message below and send it manually.
          </p>
          <label className="form-field">
            <span className="field-label">Copy email message</span>
            <textarea className="form-line form-line-area" rows={5} readOnly value={emailBody} />
          </label>
          <div className="confirmation-actions">
            <a className="contact-submit" href={mailto}>
              <Mail size={16} aria-hidden="true" />
              <span>Open email app</span>
            </a>
            <button type="button" onClick={handleEdit} className="ghost-action">
              <RotateCcw size={14} aria-hidden="true" />
              <span>Edit request</span>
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
          Prepare a deletion email below or write directly to{" "}
          <a
            className="inline-email-link"
            href={`mailto:${CONTACT_EMAIL}?subject=Account%20Deletion%20Request%20-%20EverySpend`}
          >
            {CONTACT_EMAIL}
          </a>
          . You must send the email yourself. Processing takes <strong>30–90 business days</strong> after verification.
        </p>
      </div>

      <form className="editorial-form" onSubmit={handlePrepare} noValidate>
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
            placeholder="Optional notes (please do not include bank account numbers or passwords)."
            className="form-line form-line-area"
          />
        </label>

        <label className="consent-row">
          <input
            type="checkbox"
            checked={form.confirmed}
            onChange={(e) => setForm((prev) => ({ ...prev, confirmed: e.target.checked }))}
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

        <button type="submit" className="contact-submit">
          Prepare email
        </button>
      </form>
    </div>
  );
}
