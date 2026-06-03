# n8n workflows

Importable n8n workflows for Infraser automations.

## welcome-on-subscription.json

**First automation: welcome message when a subscription is activated.**

Flow: `Webhook (POST /webhook/infraser)` → `IF event == "subscription.activated"` →
`Set (prepares to / subject / text)` → `NoOp (connect your SMTP "Send Email" node here)`.
Non-matching events (e.g. `user.registered`) fall through a NoOp and are acknowledged with 200.

The webhook responds **on receipt** (`onReceived`), so the app's fire-and-forget call returns
immediately and n8n processes the workflow asynchronously.

### How to use

1. Start n8n: `npm run n8n` (or `docker compose up -d n8n`) and open http://localhost:5678.
2. Create the owner account on first load.
3. **Workflows → Import from File** → select this JSON → **Save**, then toggle the workflow **Active**.
4. Put the webhook URL in the app's `.env`:
   ```
   N8N_WEBHOOK_URL="http://localhost:5678/webhook/infraser"
   ```
   Restart the app. Now registering and subscribing fire `user.registered` and
   `subscription.activated` events into this workflow (see `src/lib/n8n.ts`).
5. To actually send the email, replace the **"Trimite email (conecteaza SMTP aici)"** NoOp with a
   **Send Email** node and configure SMTP credentials in n8n.

The incoming payload shape is `{ event, data, at }`; inside n8n the body is at `{{ $json.body }}`
(e.g. `{{ $json.body.data.email }}`).
