import { NextResponse } from "next/server";
import { bulkOrderSchema } from "@/lib/validation";
import { escapeHtml, isSpamTrapHit, sendMail } from "@/lib/mail";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = bulkOrderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid bulk order submission" }, { status: 400 });
  }

  if (isSpamTrapHit(parsed.data.website, parsed.data.startedAt)) {
    return NextResponse.json({ ok: true });
  }

  const data = parsed.data;
  await sendMail({
    subject: `Bulk quote request: ${data.companyName}`,
    html: `
      <h2>New Shree Masale bulk order request</h2>
      <p><strong>Company:</strong> ${escapeHtml(data.companyName)}</p>
      <p><strong>Contact Person:</strong> ${escapeHtml(data.contactPerson)}</p>
      <p><strong>Country:</strong> ${escapeHtml(data.country)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
      <p><strong>Product Requirement:</strong> ${escapeHtml(data.productRequirement)}</p>
      <p><strong>Quantity:</strong> ${escapeHtml(data.quantity)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(data.message).replaceAll("\n", "<br />")}</p>
    `
  });

  return NextResponse.json({ ok: true });
}
