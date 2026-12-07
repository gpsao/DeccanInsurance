import { NextResponse } from "next/server";

export async function dispatchWebhook(eventType: string, referenceId: string, payload: Record<string, unknown>) {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    return { delivered: false, mode: "local-ack" as const };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType,
        referenceId,
        timestamp: new Date().toISOString(),
        payload,
      }),
    });
    return { delivered: res.ok, mode: "webhook" as const };
  } catch {
    return { delivered: false, mode: "webhook-fallback" as const };
  }
}

export function validationErrorResponse(issues: { path: (string | number)[]; message: string }[]) {
  return NextResponse.json(
    {
      ok: false,
      error: "Validation failed. Please review the highlighted fields.",
      issues: issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    },
    { status: 400 }
  );
}
