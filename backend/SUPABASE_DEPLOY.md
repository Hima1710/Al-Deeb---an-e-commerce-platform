# Deploying to Supabase (Edge Functions)

Follow these steps to deploy the checkout and webhook Edge Functions to your Supabase project.

1) Install and login Supabase CLI

```powershell
npm install -g supabase
supabase login
```

2) Initialize (if you didn't already)

```powershell
cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\backend"
supabase init
```

3) Set your project ref (Project ID). You can either set `--project-ref` on deploy commands or run:

```powershell
supabase link --project-ref YOUR_PROJECT_ID
```

4) Add secrets (set from Supabase dashboard or CLI)

```powershell
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="<service-role-key>" SUPABASE_URL="https://<project>.supabase.co" STRIPE_SECRET_KEY="sk_test_..." STRIPE_WEBHOOK_SECRET="whsec_..."
```

5) Deploy functions

```powershell
supabase functions deploy checkout --project-ref YOUR_PROJECT_ID
supabase functions deploy webhook --project-ref YOUR_PROJECT_ID
```

6) Configure Stripe webhook

- In Stripe Dashboard, add a webhook endpoint:
  - `https://<YOUR_PROJECT_REF>.functions.supabase.co/webhook`
  - Select `checkout.session.completed` event (and others you need)
  - Copy the webhook secret into Supabase secrets as `STRIPE_WEBHOOK_SECRET`.

7) Run the SQL in `backend/supabase/init.sql` inside Supabase SQL editor to create tables and helper function.

8) Seed products: use Supabase Table editor or run INSERT statements that match IDs in `react-app/src/data/products.js`.

Frontend integration
- Update frontend to POST to `https://<YOUR_PROJECT_REF>.functions.supabase.co/checkout` with body `{ items, customer }` (JSON), then redirect the user to the returned `url`.

Testing webhooks locally
- Use `stripe listen --forward-to https://<YOUR_PROJECT_REF>.functions.supabase.co/webhook` or use a local tunnel.
