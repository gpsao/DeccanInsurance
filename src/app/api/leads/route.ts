import { NextRequest, NextResponse } from "next/server";
import { generateReferenceId, quoteLeadSchema } from "@/lib/validation";
import { dispatchWebhook, validationErrorResponse } from "@/lib/intake";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = quoteLeadSchema.safeParse(body);

    if (!parsed.success) {
      return validationErrorResponse(parsed.error.issues);
    }

    const referenceId = generateReferenceId("Q");
    const { websiteHoneypot: _hp, ...cleanData } = parsed.data;
    void _hp;

    const delivery = await dispatchWebhook("quote.lead", referenceId, cleanData);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliveryMode: delivery.mode,
        message: "Your insurance advisory request has been logged. A licensed advisor will connect within 1 business day.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload" }, { status: 400 });
  }
}
