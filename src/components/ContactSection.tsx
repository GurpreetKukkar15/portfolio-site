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
    <section id="contact" className="py-32 px-6 sm:px-12 max-w-5xl mx-auto">
      <div className="rule mb-16" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        {/* Left */}
        <div>
          <p className="label mb-8">Contact</p>
          <h2 style={{
            fontFamily: "var(--font-serif)", fontSize: "clamp(32px, 4.5vw, 44px)",
            fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.2,
            color: "var(--text)", marginBottom: "20px",
          }}>
            Let&apos;s work<br /><span style={{ fontStyle: "italic" }}>together</span>
          </h2>
          <p style={{ fontSize: "15px", fontWeight: 400, color: "var(--dim)", lineHeight: 1.75, marginBottom: "40px" }}>
            Open to Summer 2026 SDE / ML internships, research collaborations,
            and interesting projects. Reach out through the form or directly.
          </p>

          <div className="space-y-4 mb-10">
            {CHANNELS.map((item) => (
              <div key={item.label} className="flex gap-8">
                <span className="flex-shrink-0 w-20" style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
                  {item.label}
                </span>
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  style={{
                    fontSize: "13px", color: "var(--dim)", fontWeight: 500,
                    textDecoration: "underline",
                    textDecorationColor: "var(--border-hi)",
                    textUnderlineOffset: "3px",
                    transition: "color 0.25s, text-decoration-color 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--accent)";
                    el.style.textDecorationColor = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = "var(--dim)";
                    el.style.textDecorationColor = "var(--border-hi)";
                  }}
                >
                  {item.val}
                </a>
              </div>
            ))}
          </div>

          <a href={PLAYER.resume} download className="btn-ghost" style={{ padding: "11px 24px", fontSize: "13px" }}>
            Download Resume
          </a>
        </div>

        {/* Right — form */}
        <div>
          {status === "success" ? (
            <div className="py-12 space-y-3">
              <p className="serif" style={{ fontSize: "22px", color: "var(--text)" }}>Message sent.</p>
              <p style={{ fontWeight: 400, color: "var(--dim)", fontSize: "15px" }}>I&apos;ll be in touch soon.</p>
              <button onClick={() => setStatus("idle")} className="btn-ghost" style={{ marginTop: "24px" }}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              <div>
                <label className="label block mb-3">Name</label>
                <input
                  className="input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required maxLength={100}
                />
              </div>
              <div>
                <label className="label block mb-3">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label block mb-3">Message</label>
                <textarea
                  className="input"
                  placeholder="Hello Gurpreet..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required maxLength={2000}
                />
              </div>
              {status === "error" && (
                <p style={{ fontSize: "13px", color: "#f87171", fontWeight: 400 }}>{errMsg}</p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn"
                style={{ opacity: status === "sending" ? 0.4 : 1 }}
              >
                {status === "sending" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid var(--border)",
        marginTop: "80px", paddingTop: "40px", paddingBottom: "16px",
        display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px",
      }}>
        <span style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
          Gurpreet Kukkar &copy; {new Date().getFullYear()}
        </span>
        <span style={{ fontSize: "13px", color: "var(--lo)", fontWeight: 400 }}>
          Los Angeles, CA
        </span>
      </div>
    </section>
  );
}
