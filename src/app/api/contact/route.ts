import { NextRequest, NextResponse } from "next/server";
import clientPromise, { DB_NAME } from "@/lib/mongodb";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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

    // Save to MongoDB
    const client = await clientPromise;
    await client.db(DB_NAME).collection("events").insertOne({
      type:      "contact",
      name:      name.slice(0, 100),
      email:     email.slice(0, 200),
      message:   message.slice(0, 2000),
      timestamp: new Date(),
      date:      new Date().toISOString().slice(0, 10),
    });

    // Send email notification
    if (process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL) {
      await resend.emails.send({
        from:    "Portfolio <onboarding@resend.dev>",
        to:      process.env.NOTIFY_EMAIL,
        subject: `New message from ${name}`,
        html: `
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br/>")}</p>
        `,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
