type WelcomeRecipient = { phone: string; name?: string | null };

/**
 * Sends an approved WhatsApp template only when the Business Cloud API is configured.
 * A template is required for a business-initiated welcome message outside an open chat.
 */
export async function sendWhatsAppWelcome(recipient: WelcomeRecipient): Promise<void> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const template = process.env.WHATSAPP_WELCOME_TEMPLATE;
  if (!token || !phoneNumberId || !template) return;

  const to = recipient.phone.replace(/\D/g, "");
  if (to.length < 10) return;
  const res = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: { name: template, language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE ?? "en" } },
    }),
  });
  if (!res.ok) console.error("WhatsApp welcome notification failed", await res.text());
}
