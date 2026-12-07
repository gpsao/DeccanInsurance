import { NextRequest, NextResponse } from "next/server";
import { generateReferenceId, grievanceSchema } from "@/lib/validation";
import { dispatchWebhook, validationErrorResponse } from "@/lib/intake";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = grievanceSchema.safeParse(body);

    if (!parsed.success) {
      return validationErrorResponse(parsed.error.issues);
    }

    const referenceId = generateReferenceId("GRV");
    const { websiteHoneypot: _hp, ...cleanData } = parsed.data;
    void _hp;

    const delivery = await dispatchWebhook("compliance.grievance", referenceId, cleanData);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        deliveryMode: delivery.mode,
        sla: "Written acknowledgment within 3 working days; resolution within 14 calendar days.",
        message: "Your grievance has been formally registered under IRDAI & DPDP Redressal procedures.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload" }, { status: 400 });
  }
}
