import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
const fields = {
  type: "Enquiry",
  service: "Service",
  category: "Hardware",
  quantity: "Quantity",
  condition: "Condition",
  company: "Company",
  person: "Contact",
  email: "Reply address",
  phone: "Phone",
  logistics: "Logistics / scope",
  certificate: "Erasure certificate requested",
  message: "Details",
  language: "Language",
};
const address = (value) =>
  typeof value === "string" &&
  value.length <= 254 &&
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value);
function throttle() {
  const hits = new Map();
  return (ip) => {
    const now = Date.now();
    if (hits.size >= 1000)
      for (const [k, v] of hits) if (v.until < now) hits.delete(k);
    if (!hits.has(ip) || hits.get(ip).until < now)
      hits.set(ip, { count: 0, until: now + 60000 });
    return ++hits.get(ip).count > 6;
  };
}
const limited = throttle();
export const smtpSettings = () => {
  const {
    SMTP_HOST: host,
    SMTP_USER: user,
    SMTP_PASS: pass,
    INQUIRY_TO_EMAIL: to,
  } = process.env;
  const port = Number(process.env.SMTP_PORT || 465);
  if (
    !address(user) ||
    !address(to) ||
    !pass ||
    !host ||
    ![465, 587].includes(port)
  )
    return null;
  return {
    from: user,
    to,
    config: {
      host,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user, pass },
      tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 16000,
      disableFileAccess: true,
      disableUrlAccess: true,
    },
  };
};
export function buildMail(p, safe, { from, to }, reference) {
  const intent =
    {
      buy: "Wholesale purchase",
      sell: "Offer hardware",
      general: "Business enquiry",
    }[p.type] || "B2B enquiry";
  const rows = Object.entries(fields)
    .map(([key, label]) => [
      label,
      key === "certificate"
        ? p.certificate
          ? "Yes"
          : "No"
        : String(p[key] || "").trim(),
    ])
    .filter(([, v]) => v);
  const text = rows.map(([label, value]) => label + ": " + value).join("\n");
  const html =
    '<div style="font:15px Arial;color:#152e23;max-width:660px;margin:auto"><div style="background:#102820;color:white;padding:24px"><b>Morventic Remarketing</b><h2 style="margin:18px 0 0">' +
    esc(String(intent)) +
    " · MR-" +
    reference +
    '</h2></div><table style="width:100%;border-collapse:collapse">' +
    rows
      .map(
        ([name, value]) =>
          '<tr><th align="left" valign="top" style="background:#eef6f1;padding:12px;border-bottom:1px solid #ddd">' +
          name +
          '</th><td style="padding:12px;white-space:pre-wrap;border-bottom:1px solid #ddd">' +
          esc(value) +
          "</td></tr>",
      )
      .join("") +
    "</table><p>Attachments · " +
    safe.length +
    " " + safe.map(f=>esc(f.filename)).join(" · ") + '</p><a style="display:inline-block;background:#126342;color:white;padding:14px 22px;text-decoration:none" href="mailto:'+encodeURIComponent(p.email)+'">Reply to enquiry</a><p>Morventic Remarketing · MR-'+reference+'</p></div>';
  return {
    from: { name: "Morventic Remarketing", address: from },
    to,
    replyTo: p.email,
    subject:
      "[MR " +
      reference +
      "] " +
      intent +
      " · " +
      String(p.service || p.category || "IT").slice(0, 35) +
      " | " +
      p.company.slice(0, 75),
    text,
    html,
    attachments: safe.map((f) => ({
      filename: f.filename,
      content: Buffer.from(f.content, "base64"),
    })),
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}
const MAX_BYTES = 3 * 1024 * 1024;
const esc = (s) =>
  String(s || "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const origin = req.headers.origin;
  if (origin) {
    try {
      const parsed = new URL(origin);
      if (
        !["http:", "https:"].includes(parsed.protocol) ||
        parsed.host !== req.headers.host
      )
        return res.status(403).json({ error: "Invalid origin" });
    } catch {
      return res.status(403).json({ error: "Invalid origin" });
    }
  }
  let p = req.body || {};
  if (typeof p === "string") {
    try {
      p = JSON.parse(p);
    } catch {
      return res.status(400).json({ error: "Invalid JSON" });
    }
  }
  const len = Number(req.headers["content-length"] || 0);
  if (len > 4_450_000)
    return res.status(413).json({ error: "Request too large" });
  if (!p || typeof p !== "object")
    return res.status(400).json({ error: "Invalid data" });
  if (p.website) return res.status(400).json({ error: "Invalid form" });
  if (
    !address(p.email) ||
    Object.keys(fields).some(
      (key) =>
        key !== "certificate" &&
        p[key] != null &&
        (typeof p[key] !== "string" || p[key].length > 3000),
    ) ||
    (p.certificate != null && typeof p.certificate !== "boolean") ||
    /[\r\n]/.test([p.company, p.type, p.service, p.category].join("")) ||
    (p.attachments != null && !Array.isArray(p.attachments))
  )
    return res.status(400).json({ error: "Invalid fields" });
  const required = ["company", "person", "email", "message"];
  if (
    required.some((k) => !String(p[k] ?? "").trim()) ||
    p.consent !== true ||
    !/^\S+@\S+\.\S+$/.test(String(p.email))
  )
    return res.status(400).json({ error: "Missing required data" });
  if (required.some((k) => String(p[k]).length > 3000))
    return res.status(400).json({ error: "Field too long" });
  if (
    typeof p.email !== "string" ||
    p.email.length > 254 ||
    !/^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/.test(p.email) ||
    /[\r\n]/.test(String(p.company))
  )
    return res.status(400).json({ error: "Invalid contact details" });
  const files = Array.isArray(p.attachments) ? p.attachments : [];
  if (files.length > 4)
    return res.status(413).json({ error: "Too many files" });
  let size = 0;
  const safe = [];
  for (const f of files) {
    if (
      !f ||
      typeof f.filename !== "string" ||
      /[\/\\\x00-\x1f]/.test(f.filename) ||
      f.filename.length > 120
    )
      return res.status(400).json({ error: "Invalid filename" });
    const filename = String(f.filename || "").slice(0, 120);
    const ext = filename.split(".").pop().toLowerCase();
    if (
      !["jpg", "jpeg", "png", "webp", "pdf", "csv", "xlsx"].includes(ext) ||
      typeof f.content !== "string" ||
      !/^[a-z0-9+/=]+$/i.test(f.content)
    )
      return res.status(400).json({ error: "Invalid attachment" });
    const bytes = Buffer.from(f.content, "base64");
    if (
      (ext === "pdf" && bytes.subarray(0, 5).toString() !== "%PDF-") ||
      (ext === "xlsx" && bytes.subarray(0, 4).toString("hex") !== "504b0304") ||
      (ext === "png" &&
        bytes.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") ||
      (["jpg", "jpeg"].includes(ext) &&
        bytes.subarray(0, 3).toString("hex") !== "ffd8ff") ||
      (ext === "webp" && bytes.subarray(8, 12).toString() !== "WEBP")
    )
      return res.status(400).json({ error: "Invalid file type" });
    if (!bytes.length || bytes.toString("base64") !== f.content)
      return res.status(400).json({ error: "Invalid file" });
    size += bytes.length;
    safe.push({ filename, content: f.content });
  }
  if (size > MAX_BYTES)
    return res.status(413).json({ error: "Attachments too large" });

  const settings = smtpSettings();
  if (!settings)
    return res.status(503).json({ error: "Mail service unavailable" });
  const ip = req.headers["x-vercel-forwarded-for"] || req.socket?.remoteAddress;
  if (ip && limited(ip))
    return res.status(429).json({ error: "Too many enquiries" });
  const reference = randomUUID().slice(0, 8).toUpperCase();
  try {
    const transport = nodemailer.createTransport(settings.config);
    const info = await transport.sendMail(
      buildMail(p, safe, settings, reference),
    );
    if (!info.accepted?.length || !info.messageId) throw Error("Unaccepted");
    console.info("Enquiry accepted", reference, safe.length);
    return res.status(200).json({ ok: true, id: reference });
  } catch (e) {
    console.error(
      "SMTP delivery failed",
      reference,
      e.code || "UNKNOWN",
      Number(e.responseCode) || 0,
    );
    return res.status(502).json({ error: "Delivery unavailable" });
  }
}
