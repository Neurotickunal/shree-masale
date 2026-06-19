import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation";
import { escapeHtml, isSpamTrapHit, sendMail } from "@/lib/mail";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  if (isSpamTrapHit(parsed.data.website, parsed.data.startedAt)) {
    return NextResponse.json({ ok: true });
  }

  await sendMail({
    subject: "New Shree Masale newsletter subscriber",
    html: `<p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>`
  });

  return NextResponse.json({ ok: true });
}
