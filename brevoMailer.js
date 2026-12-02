import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;

// const BREVO_FROM = "shanipandeytechv1@gmail.com";
const BREVO_FROM = "noreply@pharmmaex.com";

export async function sendBrevoMail(mailOptions) {
  const toList = []
    .concat(mailOptions.to)
    .filter(Boolean)
    .map((email) => ({ email }));

  const payload = {
    sender: { email: BREVO_FROM, name: "PharmmaEx" },
    to: toList,
    subject: mailOptions.subject,
    htmlContent: mailOptions.html,
  };

  if (mailOptions.text) {
    payload.textContent = mailOptions.text;
  }

  if (mailOptions.replyTo) {
    payload.replyTo = { email: mailOptions.replyTo };
  }

  const bccList = []
    .concat(mailOptions.bcc)
    .filter(Boolean)
    .map((email) => ({ email }));

  if (bccList.length) {
    payload.bcc = bccList;
  }

  const { data } = await axios.post(
    "https://api.brevo.com/v3/smtp/email",
    payload,
    {
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": BREVO_API_KEY,
      },
    },
  );

  return data;
}
