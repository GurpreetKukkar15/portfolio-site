"use client";
import { useState } from "react";
import { PLAYER } from "@/config/portfolio";

const CHANNELS = [
  { label: "Email",    href: `mailto:${PLAYER.email}`,     val: PLAYER.email       },
  { label: "GitHub",   href: PLAYER.github.primary.url,    val: "GurpreetKukkar15" },
  { label: "LinkedIn", href: `https://${PLAYER.linkedin}`, val: "gurpreetkukkar15" },
];

export default function ContactSection() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res  = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact">
      {/* Section header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "13px", color: "var(--accent)", fontWeight: 400 }}>05.</span>
        <h2 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text)" }}>Contact</h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>

      <p style={{ fontSize: "15px", color: "var(--dim)", lineHeight: 1.8, marginBottom: "32px", maxWidth: "480px" }}>
        Open to Summer 2026 SDE / ML internships, research collaborations, and interesting projects.
        My inbox is always open.
      </p>

      {/* Quick links */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
        {CHANNELS.map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--accent)", width: "64px", flexShrink: 0 }}>
              {item.label}
            </span>
            <a
              href={item.href}
              target={item.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              style={{ fontSize: "14px", color: "var(--dim)", fontWeight: 400, transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--dim)")}
            >
              {item.val} ↗
            </a>
          </div>
        ))}
      </div>

      {/* Contact form */}
      {status === "success" ? (
        <div style={{ padding: "32px", background: "var(--card)", border: "1px solid var(--accent-border)", borderRadius: "10px" }}>
          <p style={{ fontFamily: "var(--font-serif)", fontSize: "20px", color: "var(--text)", marginBottom: "8px" }}>Message sent.</p>
          <p style={{ fontSize: "14px", color: "var(--dim)" }}>I&apos;ll be in touch soon.</p>
          <button onClick={() => setStatus("idle")} className="btn" style={{ marginTop: "20px", fontSize: "13px", padding: "10px 20px" }}>
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
                Name
              </label>
              <input
                className="input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required maxLength={100}
              />
            </div>
            <div>
              <label style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
                Email
              </label>
              <input
                type="email"
                className="input"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <label style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "11px", color: "var(--accent)", letterSpacing: "0.1em", display: "block", marginBottom: "8px" }}>
              Message
            </label>
            <textarea
              className="input"
              placeholder="Hello Gurpreet..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required maxLength={2000}
            />
          </div>
          {status === "error" && (
            <p style={{ fontSize: "13px", color: "#f87171", fontFamily: "SF Mono, Fira Code, monospace" }}>{errMsg}</p>
          )}
          <div>
            <button type="submit" disabled={status === "sending"} className="btn" style={{ opacity: status === "sending" ? 0.4 : 1 }}>
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>
      )}

      {/* Footer */}
      <div style={{ marginTop: "80px", paddingTop: "32px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--lo)" }}>
          Designed &amp; Built by Gurpreet Kukkar
        </span>
        <span style={{ fontFamily: "SF Mono, Fira Code, monospace", fontSize: "12px", color: "var(--lo)" }}>
          &copy; {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}
