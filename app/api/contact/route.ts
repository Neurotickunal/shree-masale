import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { escapeHtml, isSpamTrapHit, sendMail } from "@/lib/mail";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form submission" }, { status: 400 });
  }

  if (isSpamTrapHit(parsed.data.website, parsed.data.startedAt)) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, subject, message } = parsed.data;
  await sendMail({
    subject: `Website enquiry: ${subject}`,
    html: `
      <h2>New Shree Masale contact enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replaceAll("\n", "<br />")}</p>
    `
  });

  return NextResponse.json({ ok: true });
}
