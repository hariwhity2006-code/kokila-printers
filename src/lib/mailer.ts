import nodemailer from "nodemailer";

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigurationError";
  }
}

export class EmailActivationPendingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailActivationPendingError";
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function formatISTTimestamp(date = new Date()): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  }).format(date);
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const portRaw = process.env.SMTP_PORT?.trim();
  const user = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();
  const secureEnv = process.env.SMTP_SECURE?.trim();

  const isPlaceholderPass =
    !rawPass ||
    rawPass === "your-16-char-gmail-app-password" ||
    rawPass === "your-16-character-app-password";

  if (!host || !user || isPlaceholderPass) {
    return null;
  }

  const pass = host.includes("gmail")
    ? rawPass.replace(/\s+/g, "")
    : rawPass;

  const port = portRaw ? Number(portRaw) : 465;
  const secure = secureEnv ? secureEnv === "true" : port === 465;

  return { host, port, secure, user, pass };
}

function getRecipientAndSender() {
  const to =
    process.env.QUOTE_RECIPIENT_EMAIL?.trim() || "kokilaprinterskpm@gmail.com";
  const user = process.env.SMTP_USER?.trim() || "kokilaprinterskpm@gmail.com";
  const from =
    process.env.SMTP_FROM?.trim() || `"Kokila Printers Website" <${user}>`;
  return { to, from };
}

async function sendViaFormSubmit(
  recipientEmail: string,
  fields: Record<string, string>,
  originUrl?: string
) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(
    recipientEmail
  )}`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Referer: originUrl || "http://localhost:3000/",
    },
    body: JSON.stringify({
      _template: "table",
      ...fields,
    }),
  });

  const data = (await res.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };

  if (data.success === true || data.success === "true") {
    return data;
  }

  const msg = String(data.message || "");
  if (msg.toLowerCase().includes("activation")) {
    throw new EmailActivationPendingError(
      `One-time email activation required: please open ${recipientEmail} and click the "Activate Form" link sent by FormSubmit, then submit again (or add SMTP_PASS in .env.local).`
    );
  }

  throw new EmailConfigurationError(
    msg ||
      "Unable to deliver email through relay. Please set SMTP_PASS in .env.local."
  );
}

export interface QuoteEmailPayload {
  fullName: string;
  mobile: string;
  email: string;
  serviceCategory: string;
  specificService: string;
  quantity: string;
  message: string;
  submittedAt: string;
  originUrl?: string;
}

export async function sendQuoteEmail(payload: QuoteEmailPayload) {
  const smtp = getSmtpConfig();
  const { to, from } = getRecipientAndSender();

  if (!smtp) {
    return sendViaFormSubmit(
      to,
      {
        _subject: `[Quote Request] ${payload.serviceCategory} - ${payload.specificService} (${payload.fullName})`,
        ...(payload.email ? { _replyto: payload.email } : {}),
        "Customer Name": payload.fullName,
        "Mobile Number": `+91 ${payload.mobile}`,
        "Email Address": payload.email || "Not provided",
        "Service Category": payload.serviceCategory,
        "Specific Service": payload.specificService,
        Quantity: payload.quantity || "Not specified",
        "Submission Date & Time (IST)": payload.submittedAt,
        "Requirements / Message": payload.message,
      },
      payload.originUrl
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const subject = `[Quote Request] ${payload.serviceCategory} - ${payload.specificService} (${payload.fullName})`;

  const textBody = [
    "NEW QUOTATION REQUEST - KOKILA PRINTERS",
    "========================================",
    `Customer Name   : ${payload.fullName}`,
    `Mobile Number   : +91 ${payload.mobile}`,
    `Email Address   : ${payload.email || "Not provided"}`,
    `Service Category: ${payload.serviceCategory}`,
    `Specific Service: ${payload.specificService}`,
    `Quantity        : ${payload.quantity || "Not specified"}`,
    `Submitted On    : ${payload.submittedAt} (IST)`,
    "",
    "Customer Message / Requirements:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; color: #0f172a;">
      <div style="background-color: #17283D; padding: 24px 28px; border-bottom: 4px solid #B49A68;">
        <h1 style="margin: 0; font-size: 20px; color: #ffffff; letter-spacing: 0.4px;">KOKILA PRINTERS</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #B49A68;">New Quotation Request Received</p>
      </div>
      <div style="padding: 24px 28px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; width: 170px; font-weight: 600;">Customer Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Mobile Number</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">+91 ${escapeHtml(payload.mobile)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Email Address</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.email || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Service Category</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.serviceCategory)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Specific Service</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-weight: 600; color: #17283D;">${escapeHtml(payload.specificService)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Quantity</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.quantity || "Not specified")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Submission Date &amp; Time</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.submittedAt)} (IST)</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #faf9f6; border-left: 4px solid #B49A68; border-radius: 6px;">
          <p style="margin: 0 0 8px; font-size: 13px; font-weight: 700; color: #17283D; text-transform: uppercase;">Customer Requirements</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
        </div>
      </div>
      <div style="background-color: #faf9f6; padding: 14px 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e8e5df;">
        Sent from Kokila Printers Website Quote Form &bull; Kottaipattinam, Tamil Nadu
      </div>
    </div>
  `;

  return transporter.sendMail({
    from,
    to,
    replyTo: payload.email || undefined,
    subject,
    text: textBody,
    html: htmlBody,
  });
}

export interface ContactEmailPayload {
  name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
  originUrl?: string;
}

export async function sendContactEmail(payload: ContactEmailPayload) {
  const smtp = getSmtpConfig();
  const { to, from } = getRecipientAndSender();

  if (!smtp) {
    return sendViaFormSubmit(
      to,
      {
        _subject: `[Website Enquiry] ${payload.subject} (${payload.name})`,
        ...(payload.email ? { _replyto: payload.email } : {}),
        Name: payload.name,
        Mobile: `+91 ${payload.mobile}`,
        Email: payload.email || "Not provided",
        Subject: payload.subject,
        "Submitted On (IST)": payload.submittedAt,
        Message: payload.message,
      },
      payload.originUrl
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const subject = `[Website Enquiry] ${payload.subject} (${payload.name})`;

  const textBody = [
    "NEW CONTACT ENQUIRY - KOKILA PRINTERS",
    "======================================",
    `Name         : ${payload.name}`,
    `Mobile       : +91 ${payload.mobile}`,
    `Email        : ${payload.email || "Not provided"}`,
    `Subject      : ${payload.subject}`,
    `Submitted On : ${payload.submittedAt} (IST)`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; color: #0f172a;">
      <div style="background-color: #17283D; padding: 24px 28px; border-bottom: 4px solid #B49A68;">
        <h1 style="margin: 0; font-size: 20px; color: #ffffff;">KOKILA PRINTERS</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #B49A68;">New Contact Form Message</p>
      </div>
      <div style="padding: 24px 28px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; width: 150px; font-weight: 600;">Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Mobile</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">+91 ${escapeHtml(payload.mobile)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.email || "Not provided")}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Subject</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.subject)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9; color: #475569; font-weight: 600;">Submitted On</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #f1f5f9;">${escapeHtml(payload.submittedAt)} (IST)</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #faf9f6; border-left: 4px solid #B49A68; border-radius: 6px;">
          <p style="margin: 0 0 8px; font-size: 13px; font-weight: 700; color: #17283D; text-transform: uppercase;">Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
        </div>
      </div>
    </div>
  `;

  return transporter.sendMail({
    from,
    to,
    replyTo: payload.email || undefined,
    subject,
    text: textBody,
    html: htmlBody,
  });
}
