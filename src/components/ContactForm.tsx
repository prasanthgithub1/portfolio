"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "@/components/Icons";

type Status = {
  type: "idle" | "loading" | "success" | "error";
  message: string;
};

type ContactResponse = {
  success?: boolean;
  message?: string;
  emailId?: string;
};

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({
    type: "idle",
    message: "",
  });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    // Run native HTML validation
    if (!form.checkValidity()) {
      form.reportValidity();

      setStatus({
        type: "error",
        message: "Please complete all required fields correctly.",
      });

      return;
    }

    const formData = new FormData(form);

    const data = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),

      // Honeypot field for basic spam protection
      company: String(formData.get("company") ?? "").trim(),
    };

    setStatus({
      type: "loading",
      message: "Sending your message...",
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as ContactResponse;

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ??
            "Unable to send your message. Please try again.",
        );
      }

      form.reset();

      setStatus({
        type: "success",
        message:
          result.message ??
          "Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Contact form submission error:", error);

      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while sending your message.",
      });
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={submit}
      aria-busy={status.type === "loading"}
    >
      {/* Honeypot field: hidden from real users */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="company">
          Company
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="form-row">
        <label htmlFor="name">
          Full Name

          <input
            id="name"
            name="name"
            type="text"
            minLength={2}
            maxLength={80}
            placeholder="Your name"
            autoComplete="name"
            disabled={status.type === "loading"}
            required
          />
        </label>

        <label htmlFor="email">
          Email Address

          <input
            id="email"
            name="email"
            type="email"
            maxLength={120}
            placeholder="you@example.com"
            autoComplete="email"
            disabled={status.type === "loading"}
            required
          />
        </label>
      </div>

      <label htmlFor="subject">
        Subject

        <input
          id="subject"
          name="subject"
          type="text"
          minLength={3}
          maxLength={140}
          placeholder="Opportunity or collaboration"
          disabled={status.type === "loading"}
          required
        />
      </label>

      <label htmlFor="message">
        Message

        <textarea
          id="message"
          name="message"
          minLength={10}
          maxLength={3000}
          rows={7}
          placeholder="Tell me about the opportunity..."
          disabled={status.type === "loading"}
          required
        />
      </label>

      <button
        className="primary-button"
        type="submit"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? (
          "Sending..."
        ) : (
          <>
            Send Message
            <ArrowRight className="icon" />
          </>
        )}
      </button>

      {status.message && (
        <p
          className={`form-status ${status.type}`}
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {status.message}
        </p>
      )}
    </form>
  );
}

