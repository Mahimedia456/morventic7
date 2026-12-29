import { loadEnv } from "vite";
import { isEmail, isSite } from "./release-validation.mjs";
const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
const checks = [
 ["Live enquiry mode",env.VITE_LIVE_FORMS==="true"],
  ["SITE_URL", isSite(env.SITE_URL)],
  ["VITE_BUSINESS_EMAIL", isEmail(env.VITE_BUSINESS_EMAIL)],
  ["INQUIRY_TO_EMAIL", isEmail(env.INQUIRY_TO_EMAIL)],
  ["SMTP_USER",isEmail(env.SMTP_USER)],["SMTP_HOST",!!env.SMTP_HOST],["SMTP_PASS",!!env.SMTP_PASS],["SMTP_PORT",["465","587"].includes(env.SMTP_PORT)],
  ["VITE_OWNER", Boolean(env.VITE_OWNER?.trim())],
  ["VITE_ADDRESS", Boolean(env.VITE_ADDRESS?.trim())],
  ["Business details reviewed", env.BUSINESS_REVIEWED === "true"],
  ["Legal and privacy text reviewed", env.LEGAL_REVIEWED === "true"],
  ["Certificate process confirmed", env.CERTIFICATE_REVIEWED === "true"],
];
for (const [name, ready] of checks) console.log((ready ? "SET " : "PENDING ") + name);
console.log("Configuration presence only. Verify actual email receipt and provider authorization separately.");
if (checks.some(([, ready]) => !ready)) process.exitCode = 1;
