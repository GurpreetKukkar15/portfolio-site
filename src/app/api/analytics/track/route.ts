import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import clientPromise, { DB_NAME } from "@/lib/mongodb";

function parseDevice(ua: string): string {
  if (/mobile/i.test(ua))  return "mobile";
  if (/tablet|ipad/i.test(ua)) return "tablet";
  return "desktop";
}

function parseBrowser(ua: string): string {
  if (/edg/i.test(ua))     return "Edge";
  if (/chrome/i.test(ua))  return "Chrome";
  if (/firefox/i.test(ua)) return "Firefox";
  if (/safari/i.test(ua))  return "Safari";
  if (/opera/i.test(ua))   return "Opera";
  return "Other";
}

function parseOS(ua: string): string {
  if (/windows/i.test(ua))       return "Windows";
  if (/mac os x|macos/i.test(ua)) return "macOS";
  if (/iphone|ipad/i.test(ua))   return "iOS";
  if (/android/i.test(ua))       return "Android";
  if (/linux/i.test(ua))         return "Linux";
  return "Other";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { type, projectId } = body as { type: string; projectId?: string };

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const ipHash = createHash("sha256").update(ip + (process.env.HASH_SALT || "portfolio_salt")).digest("hex").slice(0, 16);

    const ua      = req.headers.get("user-agent") || "";
    const country = req.headers.get("x-vercel-ip-country") || "Unknown";
    const city    = req.headers.get("x-vercel-ip-city")    || "Unknown";

    const now  = new Date();
    const date = now.toISOString().slice(0, 10); // YYYY-MM-DD

    const client = await clientPromise;
    const db     = client.db(DB_NAME);

    if (type === "pageview") {
      await db.collection("events").insertOne({
        type:      "pageview",
        timestamp: now,
        date,
        ipHash,
        country,
        city,
        device:    parseDevice(ua),
        browser:   parseBrowser(ua),
        os:        parseOS(ua),
      });
    } else if (type === "project_click" && projectId) {
      await db.collection("events").insertOne({
        type:      "project_click",
        projectId,
        timestamp: now,
        date,
        ipHash,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Analytics track error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
