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

## Configured mode

Copy .env.example to .env.local with `Copy-Item .env.example .env.local` in PowerShell or `cp .env.example .env.local` on macOS/Linux. Set LOCAL_DEMO=false and start with `npm run dev`. Open http://localhost:3000. Restart after any environment change.

| Variable | Use |
| --- | --- |
| APP_URL | Exact public origin including scheme and port. Must match browser Origin. |
| LOCAL_DEMO | Only true for local simulations. Keep false for Stripe and deployment. |
| DATA_DIR | Persistent private directory for SQLite and uploaded files. Defaults to ./data. |
| OPENAI_API_KEY | Optional server key for product copy. Only titles and notes go to the provider. |
| OPENAI_MODEL | Defaults to gpt-4.1-mini. A missing key or failed response uses a labeled local template. |
| STRIPE_SECRET_KEY | Test secret beginning sk_test_. |
| STRIPE_PRO_PRICE_ID | Recurring USD $9 monthly price ID in the same Stripe sandbox. |
| STRIPE_WEBHOOK_SECRET | Signing secret for the webhook endpoint or current CLI listener. |

Keep credentials outside Git. Use separate storage for simulated and Stripe orders.

## Stripe test mode

Create the recurring price in your sandbox and enable the customer portal for cancellation. Use Stripe CLI in another terminal.

```sh
stripe login
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the listener signing secret into .env.local and restart. Test both product checkout and the Settings upgrade with Stripe test payment details. Check that unpaid orders remain inaccessible. A completed checkout returns to a receipt. Subscription changes reconcile against Stripe's active subscriptions.

For a hosted sandbox register https://YOUR-DOMAIN/api/webhook and set its own signing secret. Subscribe to checkout.session.completed, checkout.session.async_payment_succeeded, customer.subscription.created, customer.subscription.updated and customer.subscription.deleted.

## Verify and publish

Run `npm test` and `npm run build`. For a production-mode smoke test run `npm start` after building. Tests use temporary storage and mocked provider data.

The packaged Git history was assembled in small implementation commits under a builder identity. To publish to Kanav-prog/Stan, sign in to Git for Windows using Git Credential Manager or run `gh auth login` and `gh auth setup-git`. From the extracted project run `npm run github`. The script checks main, origin and at least 150 commits. It merges the existing # Stan README-only starter, pushes without force and compares both tips. If the remote has other work it stops for review. Run `git rev-list --count HEAD` to check the count.

## Deploy a hosted test instance

Use one Linux host with Docker and a persistent volume. Set APP_URL to the final HTTPS origin, DATA_DIR=/store and LOCAL_DEMO=false in a private .env.production.local file. Set the sandbox credentials there. Use a clean build directory without external data.

```sh
docker build -t sprig .
docker volume create sprig-data
docker run -d --name sprig --restart unless-stopped --env-file .env.production.local -v sprig-data:/store -p 127.0.0.1:3000:3000 sprig
docker logs sprig
```

Proxy HTTPS to 127.0.0.1:3000 with a 9 MB request cap. Keep the webhook reachable, forward the original Origin header and restrict access to test users. Check persistence across container restarts. Stop the container for a consistent volume backup and test restores. A temporary serverless filesystem loses sales and files. Move files to private object storage and use a shared database before scaling out.

## Limits before real commerce

All paid orders belong to one Stripe test account. There are no seller payouts, taxes, refunds, email delivery, password resets or email verification. Live Stripe keys are rejected. Add connected seller onboarding and payouts, subscription audit and duplicate checkout protection, email verification, recovery, file scanning, retention rules, abuse limits and monitoring before real sales. Receipt URLs are bearer credentials. Keep them out of logs. Old file revisions are retained on disk. The landing page shows fictional sample sales.
