import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const mailEnv = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO"];

/**
 * Google Sheets runs any cell text starting with = + - @ as a formula, so
 * "+91 98..." became #ERROR! and a visitor could plant a formula in the sheet.
 * A leading apostrophe makes Sheets keep it as plain text (it is not shown).
 */
function asSheetText(value: unknown): string {
  const text = value === undefined || value === null ? "" : String(value);
  return /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, goal, budget, message, source, firstPage } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const sheetUrl = process.env.SHEET_WEBHOOK_URL;
    if (!sheetUrl) {
      return NextResponse.json(
        { error: "Missing SHEET_WEBHOOK_URL" },
        { status: 500 }
      );
    }

    const payload = {
      name: asSheetText(name),
      phone: asSheetText(phone),
      email: asSheetText(email),
      goal: asSheetText(goal),
      budget: asSheetText(budget),
      message: asSheetText(message),
      source: asSheetText(source).slice(0, 100),
      firstPage: asSheetText(firstPage).slice(0, 200),
      submittedAt: new Date().toISOString()
    };

    const sheetResponse = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    // Apps Script answers 200 even when it could not write the row; it says so in the body.
    const saved = await sheetResponse.json().catch(() => null);
    if (!sheetResponse.ok || saved?.ok === false) {
      return NextResponse.json({ error: "Sheet request failed" }, { status: 502 });
    }

    const missingMail = mailEnv.filter((key) => !process.env[key]);
    if (missingMail.length === 0) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });

      const html = `
        <h2>New Strategy Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone ?? ""}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Goal:</strong> ${goal ?? ""}</p>
        <p><strong>Budget:</strong> ${budget ?? ""}</p>
        <p><strong>Message:</strong></p>
        <p>${message ?? ""}</p>
      `;

      await transporter.sendMail({
        from: process.env.MAIL_FROM ?? `DigitalHub360 <${process.env.SMTP_USER}>`,
        to: process.env.MAIL_TO,
        replyTo: email,
        subject: `New Strategy Request — ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nGoal: ${goal ?? ""}\nBudget: ${budget ?? ""}\nMessage: ${message ?? ""}`,
        html
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
