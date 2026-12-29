import fs from "node:fs";
const files = [
  "src/main.jsx",
  "src/i18n.js",
  "src/styles.css",
  "api/inquiry.js",
  "index.html",
  "vercel.json",
];
for (const f of files) {
  if (!fs.existsSync(f)) {
    console.error("MISSING", f);
    process.exitCode = 1;
  } else console.log("OK", f, fs.statSync(f).size + " bytes");
}
for (const n of [
  "ram",
  "cpus",
  "storage",
  "servers",
  "laptops",
  "desktops",
  "motherboards",
  "networking",
  "components",
]) {
  let f = `public/assets/product-${n}.webp`;
  if (!fs.existsSync(f)) {
    console.error("MISSING", f);
    process.exitCode = 1;
  }
}
console.log("CHECK_COMPLETE", !process.exitCode);
