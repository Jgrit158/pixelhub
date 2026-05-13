import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { loadProjectEnvLocal } from "@/lib/loadProjectEnvLocal";

const loadedEnvLocalPath = loadProjectEnvLocal(import.meta.url);

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
  company?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const SMTP_HOST = process.env.SMTP_HOST?.trim();
  const SMTP_PORT = Number(process.env.SMTP_PORT ?? 587);
  const SMTP_USER = process.env.SMTP_USER?.trim();
  const SMTP_PASS = (process.env.SMTP_PASS ?? process.env.SMTP_PASSWORD ?? "").trim();
  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "holy.jaroslav@gmail.com";
  const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? SMTP_USER ?? "hello@pixelhub.cz";

  const missingEnv = [
    !SMTP_HOST ? "SMTP_HOST" : null,
    !SMTP_USER ? "SMTP_USER" : null,
    !SMTP_PASS ? "SMTP_PASS (nebo SMTP_PASSWORD)" : null,
  ].filter(Boolean);
  if (missingEnv.length > 0) {
    const devExtra =
      process.env.NODE_ENV === "development"
        ? loadedEnvLocalPath
          ? ` Soubor .env.local byl načten z: ${loadedEnvLocalPath} — zkontrolujte, že obsahuje řádek SMTP_PASS=...`
          : " Soubor .env.local se nepodařilo najít vedle package.json (zkuste spustit `npm run dev` přímo ve složce projektu pixelhub)."
        : "";
    const hint =
      process.env.NODE_ENV === "development"
        ? ` Lokálně doplněte .env.local a restartujte \`npm run dev\`. Na hostingu (Vercel/Forpsi/…) nastavte stejné proměnné v administraci projektu — .env.local se na server neodesílá.${devExtra}`
        : " Na produkčním serveru nastavte SMTP proměnné v nastavení hostingu (Environment variables). Soubor .env.local funguje jen u vás na počítači.";
    return NextResponse.json(
      { error: `Server není nakonfigurován pro odesílání e-mailu (${missingEnv.join(", ")}).${hint}` },
      { status: 500 },
    );
  }

  const payload = (await request.json().catch(() => null)) as ContactPayload | null;
  if (!payload) {
    return NextResponse.json({ error: "Neplatná data formuláře." }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim();
  const message = String(payload.message ?? "").trim();
  const company = String(payload.company ?? "").trim();

  // Honeypot: bots usually fill hidden inputs.
  if (company.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }
  if (name.length < 2) {
    return NextResponse.json({ error: "Jméno je příliš krátké (alespoň 2 znaky)." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Zadejte prosím platný e-mail." }, { status: 400 });
  }
  if (message.length < 3) {
    return NextResponse.json({ error: "Zpráva je příliš krátká (alespoň 3 znaky)." }, { status: 400 });
  }

  const authUser = (process.env.SMTP_AUTH_USER ?? SMTP_USER!).trim();
  const authPass = (process.env.SMTP_AUTH_PASS ?? SMTP_PASS).trim();
  const useSsl = SMTP_PORT === 465;
  const useStartTls = SMTP_PORT === 587;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: useSsl,
    requireTLS: useStartTls,
    auth: {
      user: authUser,
      pass: authPass,
    },
    tls: { minVersion: "TLSv1.2", servername: SMTP_HOST },
  });

  try {
    await transporter.sendMail({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `Nová poptávka webu od ${name}`,
      text: `Jméno: ${name}\nE-mail: ${email}\n\nZpráva:\n${message}`,
      html: `<p><strong>Jméno:</strong> ${name}</p><p><strong>E-mail:</strong> ${email}</p><p><strong>Zpráva:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>`,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Neznámá chyba SMTP.";
    const authHint =
      /535|Invalid login|authentication rejected|auth/i.test(message) &&
      !/Too many authorization failures/i.test(message)
        ? " Zkontroluj: 1) přihlášení stejným e-mailem a heslem na webmail.forpsi.com, 2) že schránka je opravdu u Forpsi (MX domény), 3) heslo se znakem # nebo mezerou dej do uvozovek v .env.local, např. SMTP_PASS=\"…\", 4) zkus SMTP_PORT=587. Diagnostika z terminálu: npm run test-smtp"
        : "";
    return NextResponse.json({ error: `SMTP chyba: ${message}${authHint}` }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
