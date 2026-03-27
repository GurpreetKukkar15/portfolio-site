import { NextRequest, NextResponse } from "next/server";
import clientPromise, { DB_NAME } from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("key");
  if (secret !== process.env.DASHBOARD_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const client = await clientPromise;
    const db     = client.db(DB_NAME);
    const col    = db.collection("events");

    const [
      totalPageviews,
      uniqueDays,
      byCountry,
      byDevice,
      byBrowser,
      projectClicks,
      contactCount,
      last30Days,
    ] = await Promise.all([
      col.countDocuments({ type: "pageview" }),

      col.distinct("date", { type: "pageview" }),

      col.aggregate([
        { $match: { type: "pageview" } },
        { $group: { _id: "$country", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),

      col.aggregate([
        { $match: { type: "pageview" } },
        { $group: { _id: "$device", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]).toArray(),

      col.aggregate([
        { $match: { type: "pageview" } },
        { $group: { _id: "$browser", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]).toArray(),

      col.aggregate([
        { $match: { type: "project_click" } },
        { $group: { _id: "$projectId", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]).toArray(),

      col.countDocuments({ type: "contact" }),

      col.aggregate([
        {
          $match: {
            type: "pageview",
            date: {
              $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                .toISOString()
                .slice(0, 10),
            },
          },
        },
        { $group: { _id: "$date", count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ]).toArray(),
    ]);

    return NextResponse.json({
      totalPageviews,
      uniqueDays:    uniqueDays.length,
      byCountry,
      byDevice,
      byBrowser,
      projectClicks,
      contactCount,
      last30Days,
    });
  } catch (err) {
    console.error("Analytics stats error:", err);
    return NextResponse.json({ error: "DB error" }, { status: 500 });
  }
}
