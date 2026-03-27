"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PROJECTS } from "@/config/portfolio";

interface Stats {
  totalPageviews: number;
  uniqueDays:     number;
  byCountry:      { _id: string; count: number }[];
  byDevice:       { _id: string; count: number }[];
  byBrowser:      { _id: string; count: number }[];
  projectClicks:  { _id: string; count: number }[];
  contactCount:   number;
  last30Days:     { _id: string; count: number }[];
}

function TextBar({ value, max }: { value: number; max: number }) {
  const filled = max > 0 ? Math.round((value / max) * 20) : 0;
  return (
    <span className="font-term text-sm">
      [<span style={{ color: "#33ff33" }}>{"█".repeat(filled)}</span>
      <span style={{ color: "#005500" }}>{"░".repeat(20 - filled)}</span>]
    </span>
  );
}

function DashboardInner() {
  const params  = useSearchParams();
  const key     = params.get("key") || "";
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!key) { setError("MISSING ?key= PARAMETER"); return; }
    fetch(`/api/analytics/stats?key=${encodeURIComponent(key)}`)
      .then((r) => { if (!r.ok) throw new Error("ACCESS DENIED"); return r.json(); })
      .then(setStats)
      .catch((e) => setError(e.message));
  }, [key]);

  if (error) return (
    <div className="min-h-screen bg-black flex items-center justify-center font-term">
      <div className="text-center space-y-2">
        <div style={{ color: "#ffb000" }}>&gt; ERROR: {error}</div>
        <div style={{ color: "#005500" }}>&gt; Usage: /dashboard?key=YOUR_SECRET</div>
      </div>
    </div>
  );

  if (!stats) return (
    <div className="min-h-screen bg-black flex items-center justify-center font-term">
      <div style={{ color: "#33ff33" }} className="text-lg">
        &gt; LOADING TELEMETRY<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
      </div>
    </div>
  );

  const maxDay = Math.max(...stats.last30Days.map((d) => d.count), 1);

  return (
    <div className="min-h-screen bg-black font-term p-4 sm:p-8" style={{ color: "#33ff33" }}>

      {/* Header */}
      <div className="mb-6" style={{ borderBottom: "1px solid #005500", paddingBottom: "0.5rem" }}>
        <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em" }}>
          C:\PORTFOLIO\ADMIN&gt; analytics --report
        </div>
        <div className="text-2xl tracking-widest mt-1" style={{ textShadow: "0 0 8px rgba(51,255,51,0.8)" }}>
          [ ANALYTICS DASHBOARD ]
        </div>
        <div style={{ color: "#005500", fontSize: "13px" }}>
          Generated: {new Date().toISOString().replace("T", " ").slice(0, 19)}
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "TOTAL VIEWS",    val: stats.totalPageviews },
          { label: "UNIQUE DAYS",    val: stats.uniqueDays     },
          { label: "PROJ CLICKS",    val: stats.projectClicks.reduce((a, b) => a + b.count, 0) },
          { label: "FORM SUBMITS",   val: stats.contactCount   },
        ].map((card) => (
          <div key={card.label} style={{ border: "1px solid #005500", padding: "1rem" }}>
            <div style={{ color: "#005500", fontSize: "12px", letterSpacing: "0.1em" }}>{card.label}</div>
            <div className="text-3xl mt-1" style={{ textShadow: "0 0 10px rgba(51,255,51,0.9)" }}>
              {card.val.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Last 30 days — ASCII bar chart */}
      <div style={{ border: "1px solid #005500", padding: "1rem", marginBottom: "1.5rem" }}>
        <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
          [ PAGEVIEWS — LAST 30 DAYS ]
        </div>
        {stats.last30Days.length === 0 ? (
          <div style={{ color: "#005500" }}>NO DATA YET</div>
        ) : (
          <div className="space-y-0.5">
            {stats.last30Days.map((d) => {
              const bars = Math.round((d.count / maxDay) * 40);
              return (
                <div key={d._id} className="flex gap-2 items-center text-sm">
                  <span style={{ color: "#005500", width: "70px", flexShrink: 0 }}>{d._id.slice(5)}</span>
                  <span style={{ color: "#33ff33", letterSpacing: "-1px" }}>{"█".repeat(bars)}</span>
                  <span style={{ color: "#005500" }}>{d.count}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Countries */}
        <div style={{ border: "1px solid #005500", padding: "1rem" }}>
          <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
            [ TOP COUNTRIES ]
          </div>
          {stats.byCountry.length === 0
            ? <div style={{ color: "#005500" }}>NO DATA</div>
            : stats.byCountry.slice(0, 8).map((row) => (
              <div key={row._id} className="flex gap-2 items-center text-sm mb-1">
                <span style={{ color: "#00aa00", width: "36px", flexShrink: 0 }}>{row._id || "??"}</span>
                <TextBar value={row.count} max={stats.byCountry[0]?.count || 1} />
                <span style={{ color: "#005500" }}>{row.count}</span>
              </div>
            ))
          }
        </div>

        {/* Devices + Browsers */}
        <div style={{ border: "1px solid #005500", padding: "1rem" }}>
          <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
            [ DEVICES ]
          </div>
          {stats.byDevice.map((row) => (
            <div key={row._id} className="flex gap-2 items-center text-sm mb-1">
              <span style={{ color: "#00aa00", width: "64px", flexShrink: 0 }}>{row._id}</span>
              <TextBar value={row.count} max={stats.byDevice[0]?.count || 1} />
              <span style={{ color: "#005500" }}>{row.count}</span>
            </div>
          ))}
          <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em", margin: "0.75rem 0 0.5rem" }}>
            [ BROWSERS ]
          </div>
          {stats.byBrowser.map((row) => (
            <div key={row._id} className="flex gap-2 items-center text-sm mb-1">
              <span style={{ color: "#00aa00", width: "64px", flexShrink: 0 }}>{row._id}</span>
              <TextBar value={row.count} max={stats.byBrowser[0]?.count || 1} />
              <span style={{ color: "#005500" }}>{row.count}</span>
            </div>
          ))}
        </div>

        {/* Project clicks */}
        <div style={{ border: "1px solid #005500", padding: "1rem" }}>
          <div style={{ color: "#005500", fontSize: "13px", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
            [ PROJECT CLICKS ]
          </div>
          {stats.projectClicks.length === 0
            ? <div style={{ color: "#005500" }}>NO CLICKS YET</div>
            : stats.projectClicks.map((row) => {
              const proj = PROJECTS.find((p) => p.id === row._id);
              return (
                <div key={row._id} className="flex gap-2 items-center text-sm mb-1">
                  <span style={{ color: "#00aa00", width: "80px", flexShrink: 0, overflow: "hidden" }}>
                    {(proj?.title || row._id).toUpperCase().slice(0, 10)}
                  </span>
                  <TextBar value={row.count} max={stats.projectClicks[0]?.count || 1} />
                  <span style={{ color: "#005500" }}>{row.count}</span>
                </div>
              );
            })
          }
        </div>
      </div>

      <div style={{ color: "#005500", fontSize: "12px", textAlign: "center", marginTop: "2rem" }}>
        C:\PORTFOLIO\ADMIN&gt; <span style={{ animation: "blink 1s step-end infinite" }}>_</span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center font-term" style={{ color: "#33ff33" }}>
        &gt; LOADING...<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
      </div>
    }>
      <DashboardInner />
    </Suspense>
  );
}
