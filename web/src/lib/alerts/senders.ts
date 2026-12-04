import type { AlertChannel } from "@prisma/client";

export type AlertMessage = {
  subject: string;
  /** Plain text: the email body, or the WhatsApp template's single text parameter. */
  text: string;
  unsubscribeUrl: string;
  oneClickUnsubscribeUrl: string;
};

export type SendOutcome = { ok: true; provider: string } | { ok: false; provider: string; error: string };

type Sender = {
  provider: string;
  configured: () => boolean;
  send: (to: string, message: AlertMessage, kind: "confirm" | "digest") => Promise<SendOutcome>;
};

const resendEmail: Sender = {
  provider: "resend",
  configured: () => Boolean(process.env.RESEND_API_KEY && process.env.ALERTS_EMAIL_FROM),
  async send(to, message) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ALERTS_EMAIL_FROM,
        to: [to],
        subject: message.subject,
        text: message.text,
        headers: {
          "List-Unsubscribe": `<${message.oneClickUnsubscribeUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      }),
    });
    return res.ok ? { ok: true, provider: "resend" } : { ok: false, provider: "resend", error: `${res.status} ${await res.text()}` };
  },
};

/** Business-initiated WhatsApp messages must use approved templates, one for confirmation and one for the digest. */
const whatsappCloud: Sender = {
  provider: "whatsapp-cloud",
  configured: () =>
    Boolean(
      process.env.WHATSAPP_ACCESS_TOKEN &&
        process.env.WHATSAPP_PHONE_NUMBER_ID &&
        process.env.WHATSAPP_ALERT_CONFIRM_TEMPLATE &&
        process.env.WHATSAPP_DIGEST_TEMPLATE,
    ),
  async send(to, message, kind) {
    const template = kind === "confirm" ? process.env.WHATSAPP_ALERT_CONFIRM_TEMPLATE : process.env.WHATSAPP_DIGEST_TEMPLATE;
    const res = await fetch(`https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: to.replace(/\D/g, ""),
        type: "template",
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE ?? "en" },
          components: [{ type: "body", parameters: [{ type: "text", text: message.text.slice(0, 1000) }] }],
        },
      }),
    });
    return res.ok
      ? { ok: true, provider: "whatsapp-cloud" }
      : { ok: false, provider: "whatsapp-cloud", error: `${res.status} ${await res.text()}` };
  },
};

/** Development only: prints the message so confirm links and digests can be tested without a provider. */
const devLog: Sender = {
  provider: "dev-log",
  configured: () => process.env.NODE_ENV !== "production",
  async send(to, message, kind) {
    console.info(`[alerts:${kind}] → ${to}\n${message.subject}\n${message.text}\n`);
    return { ok: true, provider: "dev-log" };
  },
};

const SENDERS: Record<AlertChannel, Sender[]> = {
  EMAIL: [resendEmail, devLog],
  WHATSAPP: [whatsappCloud, devLog],
};

export function senderFor(channel: AlertChannel): Sender | undefined {
  return SENDERS[channel].find((s) => s.configured());
}

export function channelProviders(): string[] {
  return (Object.keys(SENDERS) as AlertChannel[]).flatMap((c) => {
    const sender = senderFor(c);
    return sender ? [`${c} via ${sender.provider}`] : [];
  });
}

export function availableChannels(): AlertChannel[] {
  return (Object.keys(SENDERS) as AlertChannel[]).filter((c) => senderFor(c));
}
