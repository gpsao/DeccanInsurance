import { NextRequest, NextResponse } from "next/server";
import { claimIntimationSchema, generateReferenceId } from "@/lib/validation";
import { dispatchWebhook, validationErrorResponse } from "@/lib/intake";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = claimIntimationSchema.safeParse(body);

    if (!parsed.success) {
      return validationErrorResponse(parsed.error.issues);
    }

    const referenceId = generateReferenceId("CLM");
    const { websiteHoneypot: _hp, ...cleanData } = parsed.data;
    void _hp;

    const delivery = await dispatchWebhook("claims.intimation", referenceId, cleanData);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliveryMode: delivery.mode,
        message: "Claim intimation received. Our Claims Advocacy Desk will reach out within 4 business hours.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload" }, { status: 400 });
  }
}
