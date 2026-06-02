import { env } from "./env";

/**
 * Fire-and-forget automation hook. When N8N_WEBHOOK_URL is configured, the app
 * POSTs domain events to an n8n Webhook node so workflows (welcome email,
 * onboarding sequence, CRM sync, …) can react. Failures never break the request.
 */
export async function triggerAutomation(
  event: string,
  data: Record<string, unknown>,
): Promise<void> {
  if (!env.N8N_WEBHOOK_URL) return;
  try {
    await fetch(env.N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ event, data, at: new Date().toISOString() }),
    });
  } catch (err) {
    console.error("[n8n] automation webhook failed:", err);
  }
}
