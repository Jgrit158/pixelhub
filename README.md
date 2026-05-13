This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact Form SMTP setup

The contact form posts to `POST /api/contact` and sends emails via SMTP (`nodemailer`).

Create `.env.local` with:

```bash
SMTP_HOST=smtp.forpsi.com
SMTP_PORT=587
SMTP_USER=hello@pixelhub.cz
SMTP_PASS=YOUR_FORPSI_MAIL_PASSWORD
CONTACT_TO_EMAIL=holy.jaroslav@gmail.com
CONTACT_FROM_EMAIL=hello@pixelhub.cz
```

Notes:

- Prefer `SMTP_PORT=587` with TLS (Forpsi recommendation). Port `465` uses SSL (`secure: true`).
- If your Forpsi SMTP host differs, use the one shown in your Forpsi mailbox settings.
- Restart dev server after changing env vars.
- Run `npm run test-smtp` from the project root to verify SMTP login (uses `.env.local`).
- **Production:** `.env.local` is not deployed. Set the same variables in your host’s dashboard (e.g. Vercel → Project → Settings → Environment Variables). You can also use `SMTP_PASSWORD` instead of `SMTP_PASS`.
- **Forpsi:** you do not configure anything special in Outlook/Apple Mail for the *website* form — the app uses SMTP with your mailbox login. Use the SMTP server, port, and password from the Forpsi mailbox / email client setup page; if sending fails with “auth”, verify the mailbox password and that SMTP is enabled for that account.
- **Error `535` / “authentication rejected”:** username must be the **full mailbox address** (e.g. `hello@pixelhub.cz`), password must match **Webmail** login. Try resetting the mailbox password in Forpsi, paste it again into `.env.local` (no spaces around `=`), restart `npm run dev`. If it still fails on port `465`, try `SMTP_PORT=587` (TLS). Optional overrides: `SMTP_AUTH_USER`, `SMTP_AUTH_PASS` if your provider expects different auth fields than `SMTP_USER` / `SMTP_PASS`.
- If the app says `SMTP_PASS` is missing but `.env.local` exists, open the file on disk and check that the line `SMTP_PASS=...` actually contains the password after `=` (no trailing space only), then save the file and restart `npm run dev`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
