import { useState } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/SocialIcons.jsx";

const LIMITS = { name: 80, email: 120, message: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_READY = Boolean(SERVICE && TEMPLATE && PUBLIC_KEY);

function clean(value, max) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

export default function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    if (form.company.value) {
      setStatus("received.");
      return;
    }

    const name = clean(form.sender.value, LIMITS.name);
    const email = clean(form.email.value, LIMITS.email);
    const message = clean(form.message.value, LIMITS.message);

    if (!name || !email || !message) {
      setStatus("name, email, and message are required.");
      return;
    }
    if (!EMAIL.test(email)) {
      setStatus("that email does not look usable.");
      return;
    }

    if (!EMAILJS_READY) {
      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("portfolio contact")}&body=${body}`;
      return;
    }

    setBusy(true);
    setStatus("sending…");
    emailjs
      .send(
        SERVICE,
        TEMPLATE,
        {
          from_name: name,
          reply_to: email,
          to_name: "bilge",
          subject: "portfolio contact",
          message,
        },
        PUBLIC_KEY
      )
      .then(() => {
        form.reset();
        setStatus("received.");
      })
      .catch(() => {
        setStatus(`send failed. email ${profile.email} instead.`);
      })
      .finally(() => setBusy(false));
  };

  return (
    <div>
      <h1 className="page-title">Contact</h1>
      <div className="contact-row">
        <div className="panel">
          <h2>Channels</h2>
          <div className="channels">
            <a className="channel" href={profile.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon />
              <span>
                <strong>GitHub</strong>
                <span>gbilgedal</span>
              </span>
            </a>
            <a className="channel" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon />
              <span>
                <strong>LinkedIn</strong>
                <span>in/gbilge</span>
              </span>
            </a>
            <a className="channel" href={`mailto:${profile.email}`}>
              <MailIcon />
              <span>
                <strong>Mail</strong>
                <span>{profile.email}</span>
              </span>
            </a>
          </div>
        </div>
        <div className="panel">
          <h2>Message</h2>
          <form onSubmit={onSubmit} noValidate>
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hp"
              aria-hidden="true"
            />
            <input
              name="sender"
              placeholder="name"
              autoComplete="name"
              maxLength={LIMITS.name}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="email"
              autoComplete="email"
              maxLength={LIMITS.email}
              required
            />
            <textarea
              name="message"
              placeholder="message"
              maxLength={LIMITS.message}
              required
            />
            <button type="submit" disabled={busy}>
              {busy ? "sending" : "send"}
            </button>
            <div className="status" role="status">
              {status}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
