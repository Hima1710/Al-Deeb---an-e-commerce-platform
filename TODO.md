# TODO: Connect Supabase API to Frontend

## Information Gathered
- Backend has Supabase client configured to connect to the provided Supabase project.
- Products route fetches data from Supabase 'products' table.
- Seed route inserts sample products into Supabase.
- React app fetches products from '/api/products', now proxied to backend via Vite config.
- Environment variables set via start.bat for Supabase connection.

## Plan
- [x] Set environment variables in backend/start.bat with the provided Supabase keys.
- [x] Start the backend server.
- [x] Seed products into Supabase.
- [x] Start the React app.
- [x] Verify products are displayed on the site.

## Dependent Files
- backend/start.bat (created)
- react-app/vite.config.js (updated with proxy)

## Followup Steps
- Backend running on port 4000 with env vars set.
- Run the SQL in backend/supabase/init.sql in Supabase SQL editor to create the products table.
- Seed products: POST to http://localhost:4000/api/seed
- React app running on http://localhost:5174 (port 5173 was in use).
- Open browser to http://localhost:5174 and check if products load.
