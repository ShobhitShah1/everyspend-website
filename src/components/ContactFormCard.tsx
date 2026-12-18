"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_FORM_ENDPOINT } from "@/lib/site";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  topic: string;
  message: string;
};

const INITIAL_STATE: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  topic: "",
  message: "",
};

export function ContactFormCard() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    tone: "idle" | "success" | "error";
    message: string;
  }>({
    tone: "idle",
    message: "",
  });

  const updateField =
    (field: keyof ContactFormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitState({ tone: "idle", message: "" });

    try {
      const safeName = form.name.trim();
      const safeEmail = form.email.trim();
      const safeSubject = form.subject.trim();
      const safeTopic = form.topic.trim() || "General";
      const safeMessage = form.message.trim();

      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: safeName,
          email: safeEmail,
          _replyto: safeEmail,
          _subject: `[Contact] ${safeSubject}`,
          topic: safeTopic,
          message: safeMessage,
          source: "/contact",
          sent_at: new Date().toISOString(),
          _template: "table",
          _captcha: "false",
        }),
      });

      const result = (await response.json()) as {
        error?: string;
        success?: string;
      };

      if (!response.ok) {
        setSubmitState({
          tone: "error",
          message: result.error || "Unable to send right now.",
        });
        return;
      }

      setSubmitState({
        tone: "success",
        message: `Message sent to ${CONTACT_EMAIL}. We will get back soon.`,
      });
      setForm(INITIAL_STATE);
    } catch {
      setSubmitState({
        tone: "error",
        message: "Network error while sending message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="open-form">
      <div className="contact-form-heading">
        <h2>Send a message</h2>
        <p>Tell us what’s on your mind.</p>
      </div>
      <form className="editorial-form" onSubmit={handleSubmit}>
        <div className="form-grid-two">
          <label className="form-field">
            <span className="field-label">Name</span>
            <input
              required
              type="text"
              autoComplete="name"
              name="name"
              value={form.name}
              onChange={updateField("name")}
              disabled={isSubmitting}
              placeholder="Your name"
              className="form-line"
            />
          </label>
          <label className="form-field">
            <span className="field-label">Email</span>
            <input
              required
              type="email"
              autoComplete="email"
              name="email"
              value={form.email}
              onChange={updateField("email")}
              disabled={isSubmitting}
              placeholder="you@email.com"
              className="form-line"
            />
          </label>
        </div>

        <div className="form-grid-two">
          <label className="form-field">
            <span className="field-label">Subject</span>
            <input
              required
              type="text"
              value={form.subject}
              onChange={updateField("subject")}
              disabled={isSubmitting}
              placeholder="How can we help?"
              className="form-line"
            />
          </label>
          <label className="form-field">
            <span className="field-label">
              Topic <span className="field-optional">(optional)</span>
            </span>
            <input
              type="text"
              value={form.topic}
              onChange={updateField("topic")}
              disabled={isSubmitting}
              placeholder="Support, feedback, bug, etc."
              className="form-line"
            />
          </label>
        </div>

        <label className="form-field">
          <span className="field-label">Message</span>
          <textarea
            required
            rows={4}
            value={form.message}
            onChange={updateField("message")}
            disabled={isSubmitting}
            placeholder="Write your message..."
            className="form-line form-line-area"
          />
        </label>

        <button
          type="submit"
          disabled={isSubmitting}
          className="contact-submit"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </button>

        {submitState.tone !== "idle" && (
          <p
            role="status"
            className={`form-status ${
              submitState.tone === "success" ? "is-success" : "is-error"
            }`}
          >
            {submitState.message}
          </p>
        )}
      </form>
    </div>
  );
}
