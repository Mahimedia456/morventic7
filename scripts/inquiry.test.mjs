import nodemailer from "nodemailer";
import assert from "node:assert/strict";
import handle from "../api/inquiry.js";
const sample = {
  company: "Test & Co",
  email: "tester@example.org",
  message: "Sample",
  service: "erasure",
  logistics: "three drives",
  consent: true,
  certificate: true,
  attachments: [
    {
      filename: "list.csv",
      content: Buffer.from("Model,Quantity").toString("base64"),
    },
  ],
};
let calls = 0,
  request;
let reject=false;
nodemailer.createTransport=config=>({sendMail:async(mail)=>{
 calls++;
 request=mail;
 assert.equal(config.secure,true);
 assert.equal(config.tls.rejectUnauthorized,true)
 return {messageId:"test",accepted:reject?[]:[mail.to]}
}});
async function run(changes, status, method = "POST") {
  const res = {
    setHeader() {},
    status(s) {
      this.code = s;
      return this;
    },
    json(data) {
      this.data = data;
    },
  };
  await handle(
    { method, headers: {}, body: JSON.stringify({ ...sample, ...changes }) },
    res,
  );
  assert.equal(res.code, status);
  return res.data;
}
process.env.VITE_LIVE_FORMS="true";
delete process.env.SMTP_PASS;
await run({}, 503);
process.env.SMTP_PASS = "local-test";process.env.SMTP_HOST="smtp.example.org";process.env.SMTP_PORT="465";
process.env.SMTP_USER = "sender@example.org";
process.env.INQUIRY_TO_EMAIL = "team@example.org";
await run({}, 405, "GET");
await run({ consent: false }, 400);
await run({ email: "invalid" }, 400);
await run({ company: "test\nreply" }, 400);
await run({ message: " " }, 400);
await run({ email: "test@example.org\r\nBcc:other@example.org" }, 400);
{
  const response = { setHeader() {}, status(code) { this.code = code; return this; }, json() {} };
  await handle({ method: "POST", headers: { origin: "https://other.example", host: "morventic.de" }, body: sample }, response);
  assert.equal(response.code, 403);
}
await run({ attachments: Array(5).fill(sample.attachments[0]) }, 413);
for (const filename of ["../stock.pdf", "app.exe", "a.zip"])
  await run({ attachments: [{ filename, content: "MQ==" }] }, 400);
await run(
  {
    attachments: [
      { filename: "a.csv", content: Buffer.alloc(3145729).toString("base64") },
    ],
  },
  413,
);
assert.equal(calls, 0);
const accepted = await run({}, 200);
assert.match(accepted.id,/^[0-9A-F]{8}$/)
assert.equal(request.to,'team@example.org')
assert.equal(request.replyTo,sample.email)
assert.equal(request.attachments[0].content.toString(),"Model,Quantity")
assert.match(request.html,/Test &amp; Co/)
assert.match(request.text,/Erasure certificate requested: Yes/)
await run({attachments:[{filename:"invalid.pdf",content:"MQ=="}]},400);
await run({company:""},200);
assert.match(request.subject,/tester@example.org/);
assert.doesNotMatch(request.text,/^Contact:/m);
reject=true;
await run({},502)
console.log("Offline SMTP tests passed, including CSV and server rejection.")

