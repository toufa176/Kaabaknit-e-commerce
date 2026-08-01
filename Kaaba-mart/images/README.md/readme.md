# Kaaba Knit Apparel (KKA) — WordPress Build Blueprint

This prototype (index/shop/product/reviews/about/contact.html) is the exact visual
and interaction spec for your live site. Below is how a WordPress developer turns
it into the real, admin-friendly store you described.

## 1. Stack (easiest for a non-tech admin)

| Piece | Recommendation | Why |
|---|---|---|
| CMS | WordPress (latest) | Huge ecosystem, easy hosting |
| Store engine | WooCommerce | Free, handles products/orders/stock |
| Page builder | Elementor (free or Pro) | Drag-and-drop editing — no code needed for daily edits |
| Theme | Blank/Hello Elementor theme + this custom CSS as the child theme stylesheet | Keeps the exact KKA look, editable visually |
| Hosting | Any Bangladeshi/local host with free SSL (e.g. hosts offering AutoSSL/Let's Encrypt) | 1-click SSL |

## 2. Recreating each page

- **Home → index.html** = WordPress front page (Elementor template)
- **Shop → shop.html** = WooCommerce Shop archive page, styled with this CSS,
  filters via the "WooCommerce Product Filter" widget
- **Product → product.html** = WooCommerce **Single Product** template, customized
  so Add-to-Cart is replaced by the same-page order form shown here (see §4)
- **Reviews → reviews.html** = WooCommerce native product reviews, aggregated on
  a custom Elementor page, OR a reviews plugin like "Site Reviews"
- **About / Contact** = normal WordPress Pages built in Elementor

## 3. Admin panel — kept simple for a non-technical owner

Set up these WooCommerce basics once, then daily tasks are just:
- **Adding a product**: Products → Add New → upload photos, set price/sizes/colors
  as "Variations", publish. No code touched.
- **Seeing orders**: WooCommerce → Orders — shows name, phone, address, status.
- **Changing the offer countdown / sold count / stock number**: expose these as
  simple fields via **Advanced Custom Fields (ACF)** on the product edit screen,
  so the owner just types a number — the front-end (this CSS/JS logic) reads it
  automatically. No developer needed after setup.
- Recommend a **1-page printed cheat sheet** (in Bangla) for the shop owner:
  "To add a product → click here → fill these 4 boxes → click Publish."

## 4. The same-page Order → Confirmation flow

This is custom behavior (not WooCommerce's default cart/checkout redirect), built as:
- A **WooCommerce "Direct Checkout" / "Buy Now" plugin** (e.g. "WooCommerce Direct
  Checkout" or a small custom Ajax snippet) that:
  1. Adds the product to cart via AJAX when "অর্ডার করুন" is clicked
  2. Loads a simplified checkout form **inline** in the same panel (name, phone,
     address, delivery area, payment method) using WooCommerce's Store API (AJAX)
  3. On submit, places the order via AJAX and swaps the panel to the confirmation
     view — exactly like `js/main.js` does in this prototype, but calling real
     WooCommerce endpoints instead of dummy data.
- This is a moderate custom-dev task (~a few days for a WordPress developer
  familiar with the WooCommerce Store API) — flag this clearly when hiring.

## 5. WhatsApp & Messenger buttons

- Plugins: **"Click to Chat for WhatsApp"** and **"Facebook Messenger Customer
  Chat"** (official Meta plugin), placed in the same position as the Order Now
  button, pre-filled with the product name (as done in `product.html`).

## 6. Payments — secure & verified

- **bKash / Nagad**: use their official WooCommerce payment gateway plugins
  (bKash Payment Gateway for WooCommerce, Nagad Payment Gateway) — both are PCI
  considerations handled by the provider, funds go straight to the merchant
  account.
- **Cards**: SSLCommerz or ShurjoPay — popular, WooCommerce-ready Bangladeshi
  aggregators supporting Visa/Mastercard, verified merchant accounts required.
- **Cash on Delivery**: built into WooCommerce by default.
- Always use the **official/verified plugin from the payment provider**, never a
  third-party unverified one — this matters for both security and getting a
  proper merchant account.

## 7. Steadfast Courier API integration

- Steadfast provides a REST API (`https://portal.steadfast.com.bd/api/...`) with
  an **API Key + Secret** issued from their merchant dashboard.
- Recommended: the **"Steadfast Courier for WooCommerce"** plugin (or custom
  integration) which, on new WooCommerce order, automatically:
  1. Sends order (name, phone, address, COD amount) to Steadfast to **book the
     parcel**
  2. Stores the returned **Consignment ID / tracking number** on the order
  3. Optionally shows live status on the "Track Order" page (contact.html) by
     calling Steadfast's status endpoint
- Setup only requires the shop owner to paste their **API Key/Secret** into the
  plugin settings — no coding.

## 8. SSL

- Any modern host offers free SSL (Let's Encrypt/AutoSSL) with one click in
  cPanel/hPanel. After enabling, force HTTPS via the **"Really Simple SSL"**
  plugin — handles redirects automatically, zero technical knowledge needed.

## 9. Bangla + English mixed content

- Theme uses **Hind Siliguri** (Bangla + Latin) as the primary font so both
  scripts render cleanly without a separate Bangla theme/plugin.
- No multilingual plugin (like WPML) is required unless you want fully separate
  language versions — this design simply mixes both languages inline per your
  brief, matching the prototype pages.

## 10. Suggested rollout order

1. Buy hosting + domain → enable free SSL
2. Install WordPress + WooCommerce + Elementor
3. Apply this CSS as the site's custom styling (Elementor → Custom CSS, or a
   child theme)
4. Recreate the 6 pages using the HTML files here as the exact visual reference
5. Add 1–2 real products, test the order flow end-to-end
6. Connect bKash/Nagad/SSLCommerz + Steadfast API with real merchant credentials
7. Soft-launch, gather first reviews, then go live fully
