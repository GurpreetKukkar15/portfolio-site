"use client";
import { useState, useEffect } from "react";
import Link           from "next/link";
import { usePathname } from "next/navigation";
import { PLAYER, NAV_LINKS } from "@/config/portfolio";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position:        "fixed",
      top:             0,
      left:            0,
      right:           0,
      zIndex:          100,
      backgroundColor: scrolled ? "rgba(8,8,11,0.88)" : "transparent",
      backdropFilter:  scrolled ? "blur(16px)"         : "none",
      borderBottom:    scrolled ? "1px solid var(--border)" : "none",
      transition:      "background 0.3s, border-color 0.3s",
    }}>
      <div style={{
        maxWidth:       "900px",
        margin:         "0 auto",
        padding:        "0 clamp(20px, 5vw, 56px)",
        height:         "64px",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
      }}>

        {/* Name / home link */}
        <Link
          href="/"
          style={{
            fontSize:      "15px",
            fontWeight:    600,
            letterSpacing: "-0.01em",
            color:         "var(--text)",
            textDecoration: "none",
            fontFamily:    "var(--font-sans)",
          }}
        >
          {PLAYER.name}
        </Link>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ alignItems: "center", gap: "32px" }}>
          {NAV_LINKS.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  fontSize:      "13px",
                  fontWeight:    isActive ? 600 : 400,
                  color:         isActive ? "var(--text)" : "var(--lo)",
                  textDecoration: "none",
                  fontFamily:    "var(--font-sans)",
                  letterSpacing: "0.01em",
                  transition:    "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = isActive ? "var(--text)" : "var(--lo)")}
              >
                {l.label}
              </Link>
            );
          })}
          <a
            href={PLAYER.resume}
            download
            style={{
              fontSize:      "12px",
              fontWeight:    500,
              letterSpacing: "0.05em",
              color:         "var(--text)",
              border:        "1px solid var(--border-hi)",
              padding:       "7px 18px",
              borderRadius:  "4px",
              textDecoration: "none",
              transition:    "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--dim)";
              el.style.background  = "rgba(255,255,255,0.04)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "var(--border-hi)";
              el.style.background  = "transparent";
            }}
          >
            Resume ↗
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setOpen(!open)}
          style={{
            fontSize:      "12px",
            fontWeight:    500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color:         "var(--lo)",
            background:    "none",
            border:        "none",
            cursor:        "pointer",
            fontFamily:    "var(--font-sans)",
          }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          backgroundColor: "rgba(8,8,11,0.98)",
          borderTop:       "1px solid var(--border)",
          padding:         "16px clamp(20px, 5vw, 56px) 24px",
        }}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display:      "block",
                fontSize:     "14px",
                fontWeight:   pathname === l.href ? 600 : 400,
                color:        pathname === l.href ? "var(--text)" : "var(--dim)",
                textDecoration: "none",
                fontFamily:   "var(--font-sans)",
                padding:      "12px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={PLAYER.resume}
            download
            style={{
              display:       "inline-block",
              marginTop:     "16px",
              fontSize:      "12px",
              fontWeight:    500,
              letterSpacing: "0.05em",
              color:         "var(--text)",
              border:        "1px solid var(--border-hi)",
              padding:       "8px 20px",
              borderRadius:  "4px",
              textDecoration: "none",
            }}
          >
            Resume ↗
          </a>
        </div>
      )}
    </nav>
  );
}
