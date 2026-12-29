import "server-only";

type EmailInput = { to: string; subject: string; text: string; html?: string };

function fromAddress() {
  return process.env.EMAIL_FROM || process.env.SES_FROM_EMAIL || "jobautomation@localhost";
}

/** Sends through Resend, then SES, and otherwise uses a secret-free console adapter. */
export async function sendEmail(input: EmailInput) {
  if (process.env.RESEND_API_KEY) {
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: fromAddress(),
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    });
    if (result.error) throw new Error("Email provider rejected the message");
    return;
  }

  if (process.env.AWS_REGION && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
    const { SESClient, SendEmailCommand } = await import("@aws-sdk/client-ses");
    const client = new SESClient({ region: process.env.AWS_REGION });
    await client.send(
      new SendEmailCommand({
        Source: fromAddress(),
        Destination: { ToAddresses: [input.to] },
        Message: {
          Subject: { Data: input.subject, Charset: "UTF-8" },
          Body: {
            Text: { Data: input.text, Charset: "UTF-8" },
            ...(input.html ? { Html: { Data: input.html, Charset: "UTF-8" } } : {}),
          },
        },
      }),
    );
    return;
  }

  // Deliberately do not log recipients, links, OTPs, tokens, or message bodies.
  console.log(`[email:console] ${input.subject}`);
}

export async function sendReceiptEmail(input: {
  to: string;
  name: string;
  orderId: string;
  version: string;
  successUrl: string;
  kind?: "receipt" | "download";
}) {
  const subject = input.kind === "download" ? "Your jobautomation download link" : "Your jobautomation receipt";
  const text = [
    `Hi ${input.name},`,
    "",
    input.kind === "download" ? "Here is a fresh download link for jobautomation." : "Your one-time payment was confirmed.",
    `Release: ${input.version}`,
    `Order: ${input.orderId}`,
    "",
    `Open your secure download page: ${input.successUrl}`,
    "The link expires in 48 hours. Do not forward it; this is a single-user license.",
    "",
    "If you did not make this purchase, contact support through the jobautomation website.",
  ].join("\n");
  await sendEmail({ to: input.to, subject, text });
}

export async function sendRecoveryOtpEmail(to: string, code: string) {
  await sendEmail({
    to,
    subject: "Your jobautomation recovery code",
    text: `Your 6-digit recovery code is ${code}. It expires in 15 minutes and can be attempted 5 times. If you did not request it, ignore this message.`,
  });
}
