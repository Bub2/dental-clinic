import nodemailer from 'nodemailer';

function getMailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendEmail(to, subject, text) {
  const mailer = getMailer();
  if (!mailer) {
    console.log('[email:fallback]', { to, subject, text });
    return;
  }
  await mailer.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@afyadental.co.ke',
    to,
    subject,
    text,
  });
}

export async function sendSms(phone, message) {
  const { SMS_API_URL, SMS_API_KEY } = process.env;
  if (!SMS_API_URL || !SMS_API_KEY) {
    console.log('[sms:fallback]', { phone, message });
    return;
  }
  await fetch(SMS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${SMS_API_KEY}`,
    },
    body: JSON.stringify({ phone, message }),
  });
}
