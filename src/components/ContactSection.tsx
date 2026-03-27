"use client";
import { useState } from "react";
import { PLAYER } from "@/config/portfolio";

const CHANNELS = [
  { label: "Email",             href: `mailto:${PLAYER.email}`,     val: PLAYER.email       },
  { label: "GitHub",            href: PLAYER.github.primary.url,    val: "GurpreetKukkar15" },
  { label: "LinkedIn",          href: `https://${PLAYER.linkedin}`, val: "gurpreetkukkar15" },
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "transparent",
  border: "1px solid rgba(0,0,0,0.1)",
  borderRadius: "4px",
  color: "var(--text)",
  fontFamily: "var(--font-sans)",
  fontSize: "16px",
  fontWeight: 400,
  padding: "14px 16px",
  outline: "none",
  transition: "border-color 0.3s ease",
};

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
    <section id="contact" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        {/* Left */}
        <div>
          <p className="label mb-8">Contact</p>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(32px, 4.5vw, 44px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.2, color: "var(--text)", marginBottom: "20px" }}>
            Let&apos;s work<br /><span style={{ fontStyle: "italic" }}>together</span>
          </h2>
          <p style={{ fontSize: "16px", fontWeight: 400, color: "#666", lineHeight: 1.7, marginBottom: "40px" }}>
            Open to full-time roles, research collaborations, and interesting projects.
            Reach out through the form or directly.
          </p>

          <div className="space-y-4 mb-10">
            {CHANNELS.map((item, i) => (
              <div key={i} className="flex gap-8">
                <span className="flex-shrink-0 w-36" style={{ fontSize: "14px", color: "#999", fontWeight: 400 }}>{item.label}</span>
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  style={{ fontSize: "14px", color: "var(--text)", fontWeight: 500, textDecoration: "underline", textDecorationColor: "rgba(0,0,0,0.15)", textUnderlineOffset: "3px", transition: "color 0.3s, text-decoration-color 0.3s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--accent)"; el.style.textDecorationColor = "var(--accent)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--text)"; el.style.textDecorationColor = "rgba(0,0,0,0.15)"; }}
                >
                  {item.val}
                </a>
              </div>
            ))}
          </div>

          <a href={PLAYER.resume} download className="btn-ghost" style={{ padding: "12px 28px", fontSize: "13px" }}>
            Download Resume
          </a>
        </div>

        {/* Right — form */}
        <div>
          {status === "success" ? (
            <div className="py-12 space-y-3">
              <p className="serif" style={{ fontSize: "22px" }}>Message sent.</p>
              <p style={{ fontWeight: 400, color: "#666", fontSize: "16px" }}>I&apos;ll be in touch soon.</p>
              <button onClick={() => setStatus("idle")} className="btn-ghost" style={{ marginTop: "24px" }}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-8">
              <div>
                <label className="label block mb-3">Name</label>
                <input
                  style={inputStyle}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)")}
                  required maxLength={100}
                />
              </div>
              <div>
                <label className="label block mb-3">Email</label>
                <input
                  type="email"
                  style={inputStyle}
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)")}
                  required
                />
              </div>
              <div>
                <label className="label block mb-3">Message</label>
                <textarea
                  style={{ ...inputStyle, resize: "none", minHeight: "120px" }}
                  placeholder="Hello Gurpreet..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)")}
                  required maxLength={2000}
                />
              </div>
              {status === "error" && (
                <p style={{ fontSize: "13px", color: "#8B3A3A", fontWeight: 400 }}>{errMsg}</p>
              )}
              <button type="submit" disabled={status === "sending"} className="btn" style={{ opacity: status === "sending" ? 0.4 : 1 }}>
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", marginTop: "80px", paddingTop: "48px", paddingBottom: "16px" }}>
        <span style={{ fontSize: "13px", color: "#AAA", fontWeight: 400 }}>Gurpreet Kukkar &copy; {new Date().getFullYear()}</span>
      </div>
    </section>
  );
}
