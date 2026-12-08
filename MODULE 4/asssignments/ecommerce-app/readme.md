# Ecommerce app

Simple product create, list, and delete app using React, RTK Query, Express, and Supabase.

## Setup

1. Run `supabase/migrations/20261206180000_create_products.sql` in the Supabase SQL Editor.
2. Keep `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in the root `.env`.
3. Create `server/.env` and add `SUPABASE_SERVICE_ROLE_KEY`. Keep this key private; it is only used by the server.
4. In one terminal, run `cd server` then `npm.cmd run dev`.
5. In another terminal, run `cd client` then `npm.cmd run dev`.

Sign up or sign in with an email and password. Each product is saved with its owner's user ID.

Run the API tests from the project root with `node --test server/src/controllers/productController.test.js`.