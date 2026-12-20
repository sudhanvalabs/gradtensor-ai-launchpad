// Vercel Function: receives the contact form and emails it to GradTensor
// through Resend (https://resend.com/docs/api-reference/emails/send-email).
//
// Environment variables:
//   RESEND_API_KEY  required. From a Resend account or the Vercel Marketplace integration.
//   CONTACT_TO      optional. Defaults to prabhu@gradtensor.com.
//   CONTACT_FROM    optional. A sender on a domain verified in Resend.
//                   Defaults to "GradTensor website <website@gradtensor.com>".

const SERVICES: Record<string, string> = {
  capability: "Enterprise AI capability and training",
  evaluation: "Independent AI evaluation",
  other: "Something else",
};

const LIMITS = { name: 200, organisation: 200, email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

function field(data: Record<string, unknown>, key: string): string {
  const value = data[key];
  return typeof value === "string" ? value.trim() : "";
}

/** Removes line breaks so visitor input cannot add lines to the email subject. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

export async function POST(request: Request): Promise<Response> {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: "Invalid request." });
  }

  // Spam trap: people never see this field. Report success so bots do not retry.
  if (field(data, "website")) return json(200, { ok: true });

  const name = field(data, "name");
  const organisation = field(data, "organisation");
  const email = field(data, "email");
  const service = SERVICES[field(data, "service")];
  const message = field(data, "message");

  if (
    !name || name.length > LIMITS.name ||
    !organisation || organisation.length > LIMITS.organisation ||
    !email || email.length > LIMITS.email || !EMAIL_PATTERN.test(email) ||
    !service ||
    !message || message.length > LIMITS.message
  ) {
    return json(400, { error: "Please complete every field." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return json(500, { error: "Email is not configured." });
  }

  const to = process.env.CONTACT_TO || "prabhu@gradtensor.com";
  const from = process.env.CONTACT_FROM || "GradTensor website <website@gradtensor.com>";
  const text = [
    `Name: ${name}`,
    `Organisation: ${organisation}`,
    `Email: ${email}`,
    `Service: ${service}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: oneLine(`Website enquiry: ${service}, from ${name} (${organisation})`),
      text,
    }),
  });

  if (!res.ok) {
    console.error("contact: Resend returned", res.status, await res.text());
    return json(502, { error: "The enquiry could not be sent." });
  }
  return json(200, { ok: true });
}
