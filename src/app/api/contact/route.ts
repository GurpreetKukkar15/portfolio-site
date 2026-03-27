import { NextRequest, NextResponse } from "next/server";
import clientPromise, { DB_NAME } from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields required." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const client = await clientPromise;
    await client.db(DB_NAME).collection("events").insertOne({
      type:      "contact",
      name:      name.slice(0, 100),
      email:     email.slice(0, 200),
      message:   message.slice(0, 2000),
      timestamp: new Date(),
      date:      new Date().toISOString().slice(0, 10),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
