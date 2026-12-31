MOMO ADDA - FINAL MULTI-SHOP VERSION (v3)
=========================================
Includes all 7 files required to run Momo Adda independently:
1. index.html          - Customer Web App
   * Home Page: Dynamic Shop Cards (name, 2-3 line description, timing, OPEN/CLOSED badge) - No dropdown
   * Inside Shop: Shop-specific products + 4 filters (All, Pure Veg, Pure Non-Veg, Veg + Egg) + Out of Stock & Closed shop protection
   * Multi-Shop Cart: Add items from any shop freely; grouped by shop headings with subtotals & single Grand Total
   * Map Search Bar (free OpenStreetMap Nominatim) on BOTH Saved Addresses & Checkout maps
   * Gentle Location Permission Poke (Allow / Later) + silent Device Location captured on every order (never blocks order)
   * Saved Addresses: Individual Map Pin, NO Voice Note
   * Checkout: Individual Order Map Pin + Individual Order Voice Note (Firestore Base64) + Auto-compressed Screenshot (Base64)
   * OCR silent verification flag + Minor Pin Mismatch detection

2. admin.html          - Admin Panel
   * Create Shop Tab: Add/Edit/Delete shops (no hardcoded names), 2-3 line description, timing, Open/Closed toggle, delete safety warning
   * Products & Menu Tab: Select Shop dropdown, Add/Edit/Delete products, In Stock / Out of Stock toggle
   * Orders Tab: Single order card with separate shop-wise headings & subtotals, Delivery Map Pin link, Device Location (at order time) link, Base64 audio player, Base64 screenshot thumbnail
   * Manual Cleanup Button + 10-day Storage Cleanup Reminder banner
   * Customers Directory, Fraud Alerts, Roads & Pincodes, Payment & UPI Switches, Support Tickets

3. firebase-config.js  - Replace placeholders with your actual Firebase Project Config & UPI ID
4. firestore.rules     - Updated with `shops` collection rules
5. storage.rules       - Firebase Storage rules
6. lifecycle.json      - Optional 20-day auto-delete rule
7. README.txt          - Setup guide

SETUP STEPS:
1. Open firebase-config.js and fill in your real Firebase Project keys and UPI ID.
2. In Firebase Console -> Firestore Database -> Rules: Paste firestore.rules and Publish.
3. Upload all 7 files to your GitHub / Netlify hosting.
