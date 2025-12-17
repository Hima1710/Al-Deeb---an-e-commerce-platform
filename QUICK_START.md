# Quick Start — Backend + Frontend Running Locally

## Complete Instructions (Copy & Paste)

### Step 1: Install dependencies
Open PowerShell and run:
```powershell
cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\backend"
npm install

cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\react-app"
npm install
```

### Step 2: Get Supabase keys and update `.env` in backend

1. Open Supabase Dashboard → Project → Settings → API
2. Copy **Service Role Key** (secret key starting with `eyJ...`)
3. Edit `backend/.env` and replace:
   - `SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here` → paste the Service Role Key
4. Copy **Project URL** (e.g., `https://eapbopwcdhmvssduvaxb.supabase.co`) and paste it as `SUPABASE_URL=...`

### Step 3: Get Stripe test keys and update `.env` in backend

1. Go to Stripe Dashboard → Developers → API Keys (test mode)
2. Copy **Secret Key** (starts with `sk_test_...`)
3. Edit `backend/.env` and replace:
   - `STRIPE_SECRET_KEY=sk_test_your_test_key_here` → paste the Stripe Secret Key
4. For now, leave `STRIPE_WEBHOOK_SECRET` as is (we'll add it later after deploying webhook)

### Step 4: Create Supabase tables (run SQL once)

1. Open Supabase Dashboard → SQL Editor
2. Copy entire contents of `backend/supabase/init.sql` and run it
3. Then copy entire contents of `backend/supabase/seed_products.sql` and run it
   - This creates `products`, `orders`, `order_items` tables and seeds 20 products

### Step 5: Run backend and frontend locally

**Terminal 1 — Backend:**
```powershell
cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\backend"
npm run dev
```
Backend will start on http://localhost:4000

**Terminal 2 — Frontend:**
```powershell
cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\react-app"
npm run dev
```
Frontend will start on http://localhost:5173 (or next available port)

### Step 6: Test purchase flow

1. Open browser at http://localhost:5173
2. Click "Women" or "Men" → add a product to cart → click cart icon → "Checkout"
3. Fill form and click "إتمام الطلب"
4. You'll be redirected to Stripe test checkout
5. Use test card: `4242 4242 4242 4242` (any future date, any 3-digit CVC)
6. Complete payment
7. Check Supabase Dashboard → `orders` table to see your order record

### Optional: Deploy to Supabase (production)

When ready to deploy Edge Functions to live Supabase:

1. Install Supabase CLI:
```powershell
npm install -g supabase
supabase login
```

2. Link to your project:
```powershell
cd "C:\Users\HEMA\OneDrive\Desktop\grad_project\backend"
supabase link --project-ref eapbopwcdhmvssduvaxb
```

3. Set secrets:
```powershell
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="<service-role-key>" SUPABASE_URL="https://eapbopwcdhmvssduvaxb.supabase.co" STRIPE_SECRET_KEY="sk_test_..." STRIPE_WEBHOOK_SECRET="whsec_..."
```

4. Deploy functions:
```powershell
supabase functions deploy checkout --project-ref eapbopwcdhmvssduvaxb
supabase functions deploy webhook --project-ref eapbopwcdhmvssduvaxb
```

5. In Stripe Dashboard → Developers → Webhooks → Add endpoint:
   - URL: `https://eapbopwcdhmvssduvaxb.functions.supabase.co/webhook`
   - Event: `checkout.session.completed`
   - Copy signing secret and add to Supabase Secrets as `STRIPE_WEBHOOK_SECRET`

6. Update frontend `VITE_API_BASE` in `.env.local`:
```
VITE_API_BASE=https://eapbopwcdhmvssduvaxb.functions.supabase.co
```

7. Redeploy frontend to Vercel/Netlify

---

**That's it!** Your e-commerce backend is now running with Supabase database + Stripe payments.

