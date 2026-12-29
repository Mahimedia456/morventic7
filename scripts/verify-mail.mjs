if(process.env.VERCEL_ENV==="preview")process.exit(0);
import nodemailer from "nodemailer";
import { smtpSettings } from "../api/inquiry.js";
const settings = smtpSettings();
if (!settings) throw Error("Missing mail configuration");
const transport = nodemailer.createTransport(settings.config);
try {
  await transport.verify();
  console.log("SMTP_LOGIN_OK");
} catch (e) {
  console.log("SMTP_LOGIN_FAILED", e.code, Number(e.responseCode) || 0);
  process.exitCode = 1;
} finally {
  transport.close();
}
