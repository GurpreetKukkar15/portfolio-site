"use client";
import { useState, useEffect } from "react";
import { PLAYER, NAV_LINKS } from "@/config/portfolio";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(250,250,248,0.88)" : "transparent",
        backdropFilter:   scrolled ? "blur(12px)" : "none",
        border:           "none",
        outline:          "none",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-12 py-5 flex items-center justify-between">

        <button
          onClick={() => go("#hero")}
          className="serif"
          style={{ fontSize: "18px", color: "var(--text)", letterSpacing: "-0.02em" }}
        >
          {PLAYER.name}
        </button>

        <div className="hidden sm:flex items-center gap-10">
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase" as const,
                color: "var(--lo)",
                cursor: "pointer",
                transition: "color 0.3s",
                background: "none",
                border: "none",
                fontFamily: "var(--font-sans)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--lo)")}
            >
              {l.label}
            </button>
          ))}
          <a
            href={PLAYER.resume}
            download
            style={{
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              background: "var(--text)",
              color: "var(--bg)",
              padding: "10px 24px",
              borderRadius: "6px",
              textDecoration: "none",
              transition: "all 0.3s",
              whiteSpace: "nowrap" as const,
              display: "inline-block",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#333"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--text)"; }}
          >
            Resume
          </a>
        </div>

        <button
          className="sm:hidden"
          onClick={() => setOpen(!open)}
          style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" as const, cursor: "pointer", background: "none", border: "none", color: "var(--lo)", fontFamily: "var(--font-sans)" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          className="sm:hidden px-6 py-6 space-y-5"
          style={{ backgroundColor: "rgba(250,250,248,0.98)", borderTop: "1px solid rgba(0,0,0,0.06)" }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block w-full text-left"
              style={{ fontSize: "13px", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--lo)", cursor: "pointer", background: "none", border: "none", fontFamily: "var(--font-sans)", padding: "4px 0" }}
            >
              {l.label}
            </button>
          ))}
          <a
            href={PLAYER.resume}
            download
            style={{ display: "inline-block", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, background: "var(--text)", color: "var(--bg)", padding: "10px 24px", borderRadius: "6px", textDecoration: "none", marginTop: "8px" }}
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
