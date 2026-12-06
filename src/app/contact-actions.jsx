"use client";

import { useState } from "react";

export default function ContactActions({ email, github, linkedin }) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: senderName.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(
          data.error || "Could not send your message. Please try again.",
        );
        return;
      }

      setStatus("sent");
      setStatusMessage("Message sent! I'll get back to you soon.");
      setSenderName("");
      setSenderEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error while sending. Please try again or email directly.",
      );
    }
  }

  return (
    <div className="contact-interactive">
      <div className="contact-methods">
        <a className="button button-primary contact-button" href={"mailto:" + email}>
          {email}
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path
              d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <button
          type="button"
          className="button button-outline copy-email-button"
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? (
            <>
              Copied to clipboard!
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <path
                  d="m4.5 10.5 3.5 3.5 7.5-7.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          ) : (
            <>
              Copy email
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                <rect
                  x="6.5"
                  y="6.5"
                  width="9"
                  height="9"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M4.5 12.5v-7a1 1 0 0 1 1-1h7"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </>
          )}
        </button>

        {github && (
          <a
            className="button button-outline"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path
                d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}

        {linkedin && (
          <a
            className="button button-outline"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path
                d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="contact-honeypot"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
        <div className="contact-form-row">
          <label className="contact-field">
            <span>Your name</span>
            <input
              type="text"
              name="name"
              placeholder="Milourence C. Galendez"
              required
              disabled={status === "sending"}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
          </label>
          <label className="contact-field">
            <span>Your email</span>
            <input
              type="email"
              name="email"
              placeholder={email}
              required
              disabled={status === "sending"}
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
          </label>
        </div>
        <label className="contact-field">
          <span>Message</span>
          <textarea
            name="message"
            rows={4}
            placeholder="Hi Milourence, we have a Junior Full Stack Developer role open..."
            required
            disabled={status === "sending"}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <div className="contact-form-footer">
          <button
            type="submit"
            className="button button-primary contact-submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Send quick message"}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path
                d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {statusMessage && (
            <span
              className={
                status === "error"
                  ? "contact-form-status is-error"
                  : "contact-form-status"
              }
              role="status"
              aria-live="polite"
            >
              {statusMessage}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
