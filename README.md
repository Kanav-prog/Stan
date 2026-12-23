# Stan

**Sprig** is a link-in-bio storefront for selling downloadable products. The Next.js App Router serves both pages and API endpoints. Tailwind and local fonts handle presentation. Node 24 supplies SQLite and scrypt.

## Run locally

Install Node.js 24 and Git. Extract the complete archive, including the hidden .git folder. In Antigravity open the Stan directory containing package.json. Use its terminal.

```powershell
npm ci
npm run demo
```

Open http://127.0.0.1:3000. This command uses data/demo, runs on loopback and simulates purchases and plan changes. No account, keys or real charges are required to start the server. Use a fresh test email when signing up. Stop with Ctrl+C before switching modes.
