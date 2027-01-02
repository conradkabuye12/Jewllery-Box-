REVEDORE MULTI-PAGE WEBSITE + PRIVATE PRODUCT DASHBOARD

Pages include the storefront, shop, categories, product details, wishlist, cart, checkout, payment placeholder, confirmation, story, contact and admin.html.

PRODUCT MANAGEMENT
Open /admin.html to sign in and add, edit, hide/show or delete products. Upload a product photo, enter the name, price, type, material, description and occasion tags. The storefront catalogue reads from Supabase, so changes appear on the public site.

IMPORTANT: Supabase setup is required before the dashboard can save products.
1. Create a Supabase project.
2. In the Supabase SQL Editor, run the contents of supabase-schema.sql.
3. In Supabase Authentication > Providers, keep Email enabled and disable public sign-ups.
4. In Supabase Authentication > Users, manually create your own admin user. Use that email and password to sign in at /admin.html. Do not share this login.
5. In Project Settings > API, copy the Project URL and anon/public key. Paste them into supabase-config.js. The anon key is intended for browser use; never place a service_role key in this website.
6. Deploy all files to the root of your Vercel/GitHub project.
7. Visit https://YOUR-DOMAIN/admin.html and sign in.

SECURITY NOTE
The SQL policies allow authenticated users to manage inventory. This is appropriate only when public sign-ups are disabled and you manually create trusted admin accounts. Never publish the service_role key.

PRODUCT DISPLAY
Before Supabase is configured, existing sample products remain visible. Once connected, the live catalogue is read from the products table. Add your real products through admin.html. If the products table is empty, the storefront will show no live products.

PAYMENTS
MTN Mobile Money, Airtel Money and Visa remain payment interface placeholders. No payment is collected or verified until a gateway such as Pesapal is integrated.
