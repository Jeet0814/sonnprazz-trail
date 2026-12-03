════════════════════════════════════════════════════════════
  SonnPrazz — Imitation Jewellery Website
  "Made to shine with you" ✦
════════════════════════════════════════════════════════════

PAGES
  index.html      Home (hero, categories, bestsellers, story, reviews)
  shop.html       Shop — category filters, live search, sort
  product.html    Product detail (opens via ?id=<product-id>)
  cart.html       Shine Bag — cart with WhatsApp checkout
  wishlist.html   Saved pieces
  about.html      Our Story
  contact.html    Contact form, hours, FAQs

FILES
  css/style.css   All styles (colours live in the :root variables)
  js/products.js  YOUR CATALOGUE — edit names, prices, images, badges here
  js/main.js      Shared scripts — set your WHATSAPP_NUMBER at the top
  assets/         Logo files + product photos

QUICK CUSTOMISATION
  1. WhatsApp number   → js/main.js, line 6: WHATSAPP_NUMBER = "91XXXXXXXXXX"
  2. Products & prices → js/products.js (every page updates automatically)
  3. Contact details   → contact.html + footer email on every page
  4. Brand colours     → css/style.css → :root { --bg, --gold-1, ... }

GOING LIVE
  This is a static website — no server or build step needed.
  Upload the whole folder to any host: Netlify, Vercel, GitHub Pages,
  Hostinger, cPanel, etc. Point your domain at it and you're open.

NOTES
  • Cart & wishlist are stored in the visitor's browser (localStorage).
  • Product photos are AI-generated demo images — replace the files in
    assets/ with your real photography (or update js/products.js paths).
  • The checkout builds a formatted order message and opens WhatsApp;
    set your real number first (step 1 above).
