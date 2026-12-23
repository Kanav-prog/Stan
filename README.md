# Stan

**Sprig** is a link-in-bio storefront for selling downloadable products. The Next.js App Router serves both pages and API endpoints. Tailwind and local fonts handle presentation. Node 24 supplies SQLite and scrypt.

## Run locally

Install Node.js 24 and Git. Extract the complete archive, including the hidden .git folder. In Antigravity open the Stan directory containing package.json. Use its terminal.

```powershell
npm ci
npm run demo
```

Open http://127.0.0.1:3000. This command uses data/demo, runs on loopback and simulates purchases and plan changes. No account, keys or real charges are required to start the server. Use a fresh test email when signing up. Stop with Ctrl+C before switching modes.

## Try a sale

1. Create a store, then choose Add product. Upload a small TXT, PDF, ZIP, PNG, JPG, MP3 or CSV up to 8 MiB. Add a title and notes, try the template and set a price such as $9.
2. Save as a draft. Verify the store is empty, publish the draft and copy the store link.
3. Open that link in a private browser window on the same machine. Choose the product, enter a test email, simulate checkout and download. Save the private receipt URL. It expires after seven days. The app sends no email.
4. In Orders, filter by Paid and search for the email. Replacing the product file leaves prior purchases intact.
5. Publish three listings. A fourth requires Pro. In Settings, try the simulated upgrade and change the display name and bio.
