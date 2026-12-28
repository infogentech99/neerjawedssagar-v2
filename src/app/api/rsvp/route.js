import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get("name");
    const blessing = formData.get("blessing");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100 ||
      typeof blessing !== "string" ||
      !blessing.trim() ||
      blessing.trim().length > 1000
    ) {
      return NextResponse.json(
        { message: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { message: "Email configuration is missing." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS.replace(/\s/g, ""),
      },
    });

    await transporter.sendMail({
      from: `"Wedding RSVP" <${process.env.EMAIL_USER}>`,
      to: "theneersaga@gmail.com",
      replyTo: process.env.EMAIL_USER,
      subject: `New Wedding Blessing — ${name.trim()}`,
      text: `
New Wedding Blessing

Name: ${name.trim()}
Blessing: ${blessing.trim()}
      `,
    });

    return NextResponse.json(
      { message: "RSVP submitted successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("RSVP email error:", error);

    return NextResponse.json(
      { message: "Unable to submit RSVP. Please try again." },
      { status: 500 },
    );
  }
}