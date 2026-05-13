/**
 * Ověření SMTP přihlášení (stejné údaje jako v .env.local).
 * Spusť z kořene projektu: npm run test-smtp
 */
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");

const envPath = path.join(process.cwd(), ".env.local");
if (!fs.existsSync(envPath)) {
  console.error("Chybí soubor:", envPath);
  process.exit(1);
}

dotenv.config({ path: envPath, override: true });

const host = process.env.SMTP_HOST?.trim();
const port = Number(process.env.SMTP_PORT ?? 587);
const user = process.env.SMTP_USER?.trim();
const pass = (process.env.SMTP_PASS ?? process.env.SMTP_PASSWORD ?? "").trim();

if (!host || !user || !pass) {
  console.error("V .env.local chybí SMTP_HOST, SMTP_USER nebo SMTP_PASS.");
  process.exit(1);
}

console.log("Testuji SMTP:", { host, port, user, passLength: pass.length });

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  requireTLS: port === 587,
  auth: { user, pass },
  tls: { minVersion: "TLSv1.2", servername: host },
});

transporter.verify((err) => {
  if (err) {
    console.error("Chyba:", err.message);
    process.exit(1);
  }
  console.log("OK — přihlášení na SMTP serveru funguje.");
  process.exit(0);
});
