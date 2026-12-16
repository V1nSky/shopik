# DIGI Storefront

Next.js storefront for the DIGI digital goods and services shop.

## Development
Run npm install, then npm run dev.

Copy .env.example to .env.local and add the Supabase project URL and publishable/anon key to load active catalog entries from Supabase. Without credentials, the storefront uses demo catalog data.

## Important
Checkout, payment processing, customer accounts, and automated delivery are intentionally disabled. The cart is a UI demo only. Never expose a Supabase service-role key in browser environment variables.
