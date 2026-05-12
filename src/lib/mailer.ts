import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

export type InquiryKind = "general" | "investor";

export type ContactPayload = {
  kind: InquiryKind;
  name: string;
  email: string;
  company?: string;
  load?: string;
  message?: string;
};

const FROM = process.env.CONTACT_FROM_EMAIL ?? "support@carbinx.com";
const REGION = process.env.AWS_REGION ?? "us-east-1";

const TO_BY_KIND: Record<InquiryKind, string> = {
  general: process.env.CONTACT_TO_EMAIL ?? "support@carbinx.com",
  investor: process.env.INVESTOR_TO_EMAIL ?? "investors@carbinx.com",
};

const SUBJECT_BY_KIND: Record<InquiryKind, (p: ContactPayload) => string> = {
  general: (p) =>
    `New CarbinX inquiry — ${p.name}${p.company ? ` (${p.company})` : ""}`,
  investor: (p) =>
    `Investor inquiry — ${p.name}${p.company ? ` (${p.company})` : ""}`,
};

const hasSesCreds = Boolean(
  process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY,
);

const ses = hasSesCreds ? new SESv2Client({ region: REGION }) : null;

export async function sendContactEmail(p: ContactPayload): Promise<void> {
  const to = TO_BY_KIND[p.kind];
  const subject = SUBJECT_BY_KIND[p.kind](p);
  const text = [
    `Kind:    ${p.kind}`,
    `Name:    ${p.name}`,
    `Email:   ${p.email}`,
    p.company ? `Company: ${p.company}` : null,
    p.load ? `Load:    ${p.load}` : null,
    "",
    "Message:",
    p.message ?? "(none)",
  ]
    .filter(Boolean)
    .join("\n");

  if (!ses) {
    console.log("[mailer] SES creds missing — logging instead of sending:");
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(text);
    return;
  }

  await ses.send(
    new SendEmailCommand({
      FromEmailAddress: FROM,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: [p.email],
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: { Text: { Data: text, Charset: "UTF-8" } },
        },
      },
    }),
  );
}
