# KOKILA PRINTERS — Official Business Website

A modern, responsive full-stack website for **Kokila Printers** (Avudaiyar Kovil Road, Near ICICI Bank, Kottaipattinam, Tamil Nadu – 614619, India), showcasing professional printing press services and United India Insurance assistance with a working quotation and enquiry delivery system.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4 + self-hosted `@fontsource/playfair-display` & `@fontsource/inter`
- **Icons**: `lucide-react`
- **Backend Email Delivery**: Next.js Route Handlers (`/api/quote`, `/api/contact`) with **Nodemailer** (primary SMTP) and **FormSubmit** fallback when `SMTP_PASS` is unset.

---

## Deploying to Netlify (Free Tier)

This project includes [`netlify.toml`](netlify.toml) pre-configured with `@netlify/plugin-nextjs` and Node 22.

### Option A: Deploy via GitHub / Git (Recommended)

1. Initialize a Git repository (if not yet initialized) and push to GitHub/GitLab/Bitbucket:
   ```bash
   git init
   git add .
   git commit -m "Initial Kokila Printers website"
   ```
   *(Verify `.env.local` is **not** committed — it is excluded by `.gitignore`.)*
2. In **Netlify** → **Add new site** → **Import an existing project**, connect your repository.
3. Build settings are auto-detected from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
4. Under **Site configuration** → **Environment variables**, add:
   - `QUOTE_RECIPIENT_EMAIL` = `kokilaprinterskpm@gmail.com`
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_SECURE` = `true`
   - `SMTP_USER` = `kokilaprinterskpm@gmail.com`
   - `SMTP_PASS` = *(your 16-character Gmail App Password)*
   - `SMTP_FROM` = `"Kokila Printers Website <kokilaprinterskpm@gmail.com>"`
5. Click **Deploy site**.

### Option B: Deploy via Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --build --prod
```

---

## Email Delivery Notes

- **Gmail SMTP (Recommended for Production)**: Enable 2-Step Verification on `kokilaprinterskpm@gmail.com`, create a Gmail **App password** for Mail, and set `SMTP_PASS` in `.env.local` (locally) or Netlify Environment Variables (production).
- **FormSubmit Relay (Zero-Config Fallback)**: If `SMTP_PASS` is not set, submissions route through FormSubmit to `kokilaprinterskpm@gmail.com` after clicking the one-time **"Activate Form"** confirmation link sent to your inbox.

---

## Local Development

```bash
npm install
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
