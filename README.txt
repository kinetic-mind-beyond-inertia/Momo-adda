v28 CHANGES (ALL 7 NEW IMPROVEMENTS IMPLEMENTED)
================================================
1. iOS-STYLE 3-COLUMN SCROLL-WHEEL DOB PICKER (index.html -> Edit Profile):
   - Replaced the v27 3-tab grid with an authentic iOS-style 3-column scroll-wheel picker (Month | Date | Year) in a smooth bottom-sheet with '<' '>' step controls, 'Select Date of Birth' header, and 'Done' button.
   - Supports touch scroll-snap, tap-to-center, center selection highlight lines, top/bottom fade masks, and automatic valid day clamping (28 / 29 for leap years / 30 / 31).
2. CUSTOMER SIGN-UP DATE & TIME IN ADMIN PANEL (admin.html -> Customers):
   - Displays each registered customer's exact sign-up date & time in IST (formatted from createdAt).
   - Sorts customers newest sign-up first for instant visibility.
3. AUTOMATIC SHOP OPENING / CLOSING TIMING + 4-MODE CONTROL & 3 SAFETY GUARDS (admin.html & index.html):
   - Added Opening Time & Closing Time pickers in My Shops (IST clock, supports overnight slots past midnight).
   - Replaced simple Open/Close toggle with 4 clear modes in every shop's triple-dot menu & edit form:
     * Auto (टाइम के अनुसार): Automatically opens & closes on schedule.
     * आज के लिए बंद (Close for Today): Closes immediately and resumes Auto automatically at tomorrow's opening time.
     * Manual Closed (छुट्टी / बंद): Forcefully pauses the auto timer until Admin switches it back.
     * Manual Open (फोर्स ओपन): Forcefully pauses the auto timer and keeps shop open until Admin switches it back.
   - 3 Built-in Safety Guards:
     1) Persistent top warning banner in Admin Panel whenever any shop is in Manual Open/Closed mode, with 1-click '[वापस Auto करें]' button.
     2) Clear status badges on Admin shop cards (AUTO • OPEN, AUTO • CLOSED, TODAY CLOSED, MANUAL • OPEN, MANUAL • CLOSED).
     3) Smart customer badges ('CLOSED • 4:00 PM पर खुलेगी' for Auto/Today Closed, 'फिलहाल बंद है' for Manual Closed) + 30-second live refresh + re-verification on Place Order.
4. PRODUCT THUMBNAIL PHOTOS RESTORED IN 'Create Offers' (admin.html -> Create Offers):
   - Restored each product's thumbnail photo (p.imageBase64, 52x52 rounded) on the left side of the compact offer card (with clean placeholder icon if no photo is set).
5. CUSTOMER-STYLE SHOP BANNERS & THEMES IN 'My Shops' (admin.html -> My Shops):
   - Every shop card in Admin's My Shops now displays the exact same uploaded banner photo (with dark overlay) or theme gradient + emoji icon as seen on the Customer App.
6. CUSTOMER FEEDBACK, SUGGESTIONS & PRODUCT DEMANDS + 3-SUBTAB 'Reviews & Feedback' (index.html, admin.html, firestore.rules):
   - Added '💡 सुझाव और प्रोडक्ट डिमांड (Feedback & Requests)' in Customer My Account right above Logout.
   - Interactive 2-level Visual Cards + multi-select smart chips, featuring '🛍️ आपकी डिमांड / प्रोडक्ट रिक्वेस्ट' prominently with dedicated requested item box, optional 1-5★ rating for feedback categories, live anti-XSS sanitizer, and 60s anti-spam cooldown.
   - Renamed Admin 'Reviews' tab to '⭐ Reviews & Feedback' with 3 clean sub-tabs (Order Reviews | Product Demands | Service & App Feedback) so only the selected section is shown at a time.
   - IMPORTANT: PUBLISH the updated firestore.rules in Firebase Console -> Firestore Database -> Rules to enable the new 'app_feedback' collection!
7. STRICT LOWERCASE EMAIL INPUTS EVERYWHERE (admin.html & index.html):
   - Disabled keyboard auto-capitalization (autocapitalize="none") and added live lowercase conversion (cursor-preserving) on Admin Login, Customer Login, and Customer Sign Up email boxes.

v27 CHANGES (ALL 12 ROADMAP POINTS IMPLEMENTED)
===============================================
1. COMPLETE LOGOUT & SESSION CLEANUP (index.html & admin.html):
   - Clears all login/signup/profile/checkout form inputs and resets password eye toggles on logout.
   - Cleanly unsubscribes all Firestore listeners and clears in-memory caches, carts, and timers.
2. HARDENED FIRESTORE SECURITY RULES (firestore.rules):
   - Clean rules_version = '2' structure with reusable helper functions (isSignedIn, isAdmin, isOwner, isValidIndianPhone, isValidUserSelfUpdate).
   - Fixed Admin Sync Phone Login permission-denied bug by allowing Admin create/update on phone_lookup and email_lookup.
   - Added server-side enforcement for Email Verification fields (emailVerified: true requires request.auth.token.email_verified == true).
   - IMPORTANT: PUBLISH the updated firestore.rules in Firebase Console -> Firestore Database -> Rules!
3. SAVED ADDRESS MAP PIN LOCK / UNLOCK (index.html):
   - Saved addresses open in Edit mode with the map pin LOCKED by default so scrolling never moves the saved pin accidentally.
   - Added a Lock / Unlock Pin toggle button and translucent touch-pass-through lock shield; locks back automatically on save.
4. STREAMLINED CHECKOUT WITHOUT MAP + VOICE NOTE PRESERVED (index.html):
   - Removed the live map widget from Checkout for a faster, lighter checkout screen.
   - Automatically sends the selected Saved Address's saved map pin coordinates & Google Maps link with the order.
   - Voice Note recording, playback, and deletion remain 100% intact at Checkout.
5. 3-TAB DOB SCROLL SELECTOR IN YEAR -> MONTH -> DATE ORDER (index.html):
   - Replaced native calendar date-picker in Edit Profile with 3 dedicated scrollable tabs: Year -> Month -> Date.
   - Automatically calculates exact valid days (28, 29 for leap years, 30, or 31) based on selected Year & Month, preventing invalid dates.
6. PROFILE EMAIL VERIFICATION WITH 48-HOUR WINDOW & PERMANENT VERIFIED BADGE (index.html & firestore.rules):
   - Shows a live 48-hour verification countdown, Verify Email button (with 60s anti-spam cooldown), and Check Status button in Edit Profile.
   - Once verified, permanently hides the button & 48h notice and displays a permanent Verified badge.
7. CART OFFER & TOTAL SAVINGS HIGHLIGHT (index.html):
   - Displays discount % badges, strikethrough MRP, discounted prices, and per-item savings in the Cart.
   - Adds MRP vs. Discount breakdown and a highlighted Total Savings celebration banner.
8. ADMIN PANEL: 'Create Shop' RENAMED TO 'My Shops' (admin.html):
   - Opens directly into a clean list of all existing shops with a prominent '+ Add New Shop' button; form opens only when adding or editing.
9. ADMIN PANEL: ORGANIZED 'Products & Menu' SECTION (admin.html):
   - Top Shop Filter dropdown ('All Shops' + each shop) with immediate product listing and '+ Add New Product' button (collapsible form drawer).
10. TRIPLE-DOT (⋮) ACTION MENU ON EVERY SHOP & PRODUCT CARD (admin.html):
    - Consolidates Edit, Toggle Status (Open/Closed or In Stock/Out of Stock), and Delete (with confirmation) into a compact '⋮' menu.
11. SYNC PHONE LOGIN SECURITY & REPORTING IMPROVEMENTS (admin.html & index.html):
    - Normalizes phone numbers (strips spaces, dashes, +91, leading 0) to strict 10-digit Indian numbers.
    - Validates non-empty email addresses before writing to lookup tables and prevents duplicate-phone overwrites.
    - Handles empty collections safely and displays a detailed Synced vs. Skipped (with reasons) report.
12. COMPACT 'Create Offers' CARD LAYOUT WITH PER-PRODUCT DROPDOWN (admin.html):
    - Replaced horizontal percentage tabs with compact 2-column cards:
      * Left: Product Name (top) and Shop Name (bottom).
      * Right: MRP (top), active Offer % badge (middle), and per-product Offer Dropdown (0% MRP / 5% to 80% OFF with live discounted price, bottom).
    - Includes Shop Filter and Offer Status Filter (All / On Offer / No Offer), with instant Firestore updates.

v26 CHANGES (ALL 17 AUDIT BUGS & SECURITY HARDENING FIXED)
==========================================================
- CRITICAL SECURITY & FIRESTORE RULES FIXES (firestore.rules):
  * Fixed RE2 multi-line newline bypass in feedback comment rules using (?s) & (?is) flags.
  * Enforced serverCreatedAt == request.time on order creation (blocks fake future timestamps).
  * Hardened phone_lookup & email_lookup create rules to allow only the signed-in user's own email (prevents fake account-blocking DoS) and removed public userId exposure.
  * Made products orderCount / ratingSum / ratingCount rules null-safe (prevents permission-denied crash when fields are missing or null).
- CUSTOMER APP RELIABILITY & UX FIXES (index.html):
  * Sign Up rollback: if Firestore writes fail after Auth signup, automatically cleans up the Auth user so no orphan account is left stuck.
  * Complete Logout cleanup: unsubscribes orders listener, clears cart, savedAddresses, profile inputs, and activeShopId cleanly.
  * Fixed Checkout address switching bug: switching to an address without a saved map pin/Google Maps link now properly clears the old address's link & resets map coordinates.
  * Complete Checkout form reset after Place Order (clears txnId, date, time, OCR status, Google Maps link, voice note & button label).
  * Added guard when both Pay Now & COD are disabled in Admin (hides payment boxes, disables Place Order, shows clear message).
  * Fixed iPad/iPhone Safari voice note playback by recording with native supported MIME type (audio/mp4 fallback instead of hardcoded audio/webm).
  * Fixed 3-minute cancel timer phone-clock-skew issue using local order-placement timestamp tracking.
  * Feedback comment sanitizer now allows safe normal punctuation (' / & + : —) for phrases like "It's 10/10 & tasty" while still strictly blocking HTML/scripts/URLs.
  * Preserved selected road in address dropdown on live Firestore road updates; added cart max-qty cap (50) and NaN safety; handled deleted active shop cleanly; escaped all remaining innerHTML interpolations.
- ADMIN PANEL RELIABILITY & DATA INTEGRITY FIXES (admin.html):
  * Chunked Media Cleanup into safe 400-doc Firestore batches (works smoothly even with 500+ / 5000+ orders).
  * Cascade-deletes all products belonging to a shop when that shop is deleted, and updates product shopName when a shop is renamed.
  * Automatically decrements product orderCount (and rating stats if rated) when Admin deletes a non-cancelled order.
  * Added clear confirmation & Firebase Authentication Console reminder when deleting a customer account (+ cleans up addresses subcollection).
  * Properly unsubscribes Fraud & Support Ticket listeners on Admin logout (fixes memory leak / duplicate reads); shows validation alert if Shop Name is empty; escaped all remaining innerHTML fields.
- ENCODING: 100% Pure 7-bit ASCII HTML/JS preserved for flawless rendering in mobile HTML Preview apps & all browsers.
- IMPORTANT: PUBLISH the updated firestore.rules in Firebase Console -> Firestore Database -> Rules!

v25 CHANGES (EMAIL / MOBILE LOGIN + STRICT READ-ONLY PROFILE + DB LOOKUP)
=========================================================================
- LOGIN BY EMAIL OR MOBILE NUMBER (index.html):
  * Login screen now has TWO separate input boxes: Email ID and 10-digit Mobile Number (with OR divider).
  * Typing in one box automatically clears the other so there is no confusion.
  * Instant database check via phone_lookup/{phone} and email_lookup/{email} verifies whether the Mobile Number / Email was registered during Sign Up.
  * Password is verified securely via Firebase Auth (plain-text passwords are never stored in Firestore).
  * Zero email verification links or verification-gate checks — direct Login immediately after Sign Up.
- SIGN UP DUPLICATE CHECK & PERMANENT READ-ONLY FIELDS (index.html & firestore.rules):
  * Real-time duplicate check for BOTH Mobile Number and Email ID during Sign Up (fixed silent permission-denied bug from earlier versions).
  * Name, Primary Mobile Number, and Email ID are strictly locked as Read-Only both in the UI and in Firestore Rules (customers can only edit DOB and alternate phone numbers).
- EXISTING CUSTOMERS SUPPORT (admin.html & index.html):
  * Auto-syncs older accounts into phone_lookup & email_lookup the next time they log in via Email.
  * Added 1-click "🔄 Sync Phone Login" button in Admin -> Customers to enable mobile-number login for all existing customers right away.
  * Deleting a customer in Admin also cleans up their phone_lookup & email_lookup entries.
- IMPORTANT: PUBLISH the updated firestore.rules in Firebase Console -> Firestore Database -> Rules!

v24 CHANGES (RATINGS, FEEDBACK, POPULARITY & SECURITY)
======================================================
- POST-DELIVERY RATING & FEEDBACK SYSTEM (index.html):
  * Once an order is marked "Delivered", customers see a "Rate Order" button in My Orders (1 submission per order).
  * 1-to-5 star Delivery Partner rating + dynamic emojis (1 to 5) + multi-select feedback chips by rating tier (4-5, 3, 1-2 stars).
  * Per-product 1-to-5 star Food rating + dynamic emojis + multi-select food quality chips by rating tier.
  * Optional "Others" text comment with strict multi-layer Anti-XSS / Anti-Code Injection protection:
    - Frontend live sanitizer strips HTML tags (< >), code braces ({ } [ ]), script/javascript/onerror/eval keywords, max 250 chars.
    - Server-side Firestore Rules block HTML/script characters & keywords at the database level.
    - Safe escaped rendering (esc()) everywhere on both Customer and Admin views.
- CUSTOMER PRODUCT RATINGS & "MOST POPULAR" BADGE (index.html):
  * Every product card displays its rating AND review count, e.g. "⭐ 4.6 (24)".
  * Top 3 most ordered products per shop (with orderCount > 0) automatically display a "🔥 Most Popular" badge.
- ADMIN REVIEWS TAB, ORDER COUNTS & RATING OVERRIDE (admin.html):
  * New dedicated "⭐ Reviews" tab with summary dashboard (Total Reviews, Avg Delivery ★, Avg Food ★, 1★-2★ Low Rating Alerts) and filters.
  * Feedback details also appear directly inside each Order card (highlighted in red for 1★-2★ alerts).
  * In "Products & Menu", Admin sees exact Order Count ("X बार ऑर्डर हुआ") and real Original Customer Rating ("असली रेटिंग") for every product.
  * Admin can set a Custom Rating (1.0-5.0) + optional custom review count for customers, or click "Reset Auto" anytime — original rating is always preserved for Admin.
  * Added 1-click "Sync Order Counts & Ratings" button to recalculate stats from all past non-cancelled orders & reviews.
- ENCODING FIX PRESERVED:
  * Both index.html and admin.html are exported in 100% Pure 7-bit ASCII (Unicode HTML entities + JS \uXXXX escapes), preventing mojibake/garbled characters in local mobile HTML Preview apps as well as Chrome/GitHub/Netlify.
- IMPORTANT: Remember to PUBLISH the updated firestore.rules in Firebase Console -> Firestore Database -> Rules!

v23 CHANGES (FINAL CLEAN RELEASE)
=================================
- AUTH SIMPLIFIED (index.html):
  * Completely removed Email Verification gate, links, cooldown timers, and all dead verification code.
  * Users can log in directly with Email + Password without verifying email.
  * Cleaned Sign Up & Login placeholders/hints; email field guides username-only entry ("केवल @ से पहले का नाम").
  * Added Sign Up Success Popup Modal ("अकाउंट बन गया है!") with direct button to open Login tab.
- CHECKOUT & ADDRESS CLEANUP (index.html & admin.html):
  * Removed Country ("India") and Local Area dropdown; State & District auto-fill from 6-digit PIN code.
  * Fixed hidden editAddress() area crash, double-comma formatting (", ,"), and deleted-address selection reset.
- POST-ORDER CELEBRATION & 3-MINUTE CANCEL WINDOW (index.html, admin.html, firestore.rules):
  * Added confetti celebration effect + Order Placed modal directing users to My Orders.
  * Added 3-minute live countdown timer & Cancel Order button in My Orders (auto-hides after 3 minutes or once Order Preparing starts).
  * Enforced strict 3-minute server-side cancellation rule in firestore.rules (PUBLISH in Firebase Console -> Firestore -> Rules!).
  * Admin Panel highlights cancelled orders in red with CANCELLED badge and locks stage dropdown.
- CREATE OFFERS TAB (admin.html & index.html):
  * Added Create Offers tab (5% to 80% OFF in 5% steps; products outside offers remain at MRP).
  * Added Shop Filter, instant local state updates (fewer Firestore reads), and automatic sync on product/shop edit & delete.
  * Fixed main tab switching bug so active offer % button stays highlighted.
  * Customer product cards display red "% OFF" badge + strikethrough MRP + discounted price; cart & order records store mrp & offerPercent.

v17 CHANGES (review fixes)
==========================
- FIXED: missing "try" in Sign Up (index.html would not load at all).
- Voice note auto-stops at 25 seconds (shows seconds left).
- Security: customer-entered text is escaped in admin + customer pages (XSS fix); only http/https map links allowed.
- Firestore rules: stricter order create check + UTR must be 12 digits and belong to the user.
  (PUBLISH the new firestore.rules in Firebase Console -> Firestore -> Rules.)
- FIXED: admin saving any setting no longer resets the customer from COD back to Pay Now.
- NEW: Maintenance switch in Admin -> Settings (customers see a maintenance screen, orders blocked).
- NEW: Live price - cart total updates instantly when admin changes a price, with a notice.
- Payment Date/Time from screenshot are now info only (no longer raise the "verify" flag).
- NEW: Storage meter in Admin -> Orders (green/yellow/red + top banner at 500 MB / 800 MB).
- Default UPI payee name changed from "na" to "Momo Adda".
- Duplicate UTR: order is accepted, admin gets a red alert with name, phone, email, user ID.
- Admin order list shows latest 100 orders.
- Delivery radius 4 km around Madhuban Sweets; remote order = pin more than 3 km from there.
- storage.rules and lifecycle.json kept for future use (app does not use Firebase Storage yet).

MOMO ADDA - COMPLETE FINAL PACKAGE (v16)
=========================================
Includes ALL 7 files required to run Momo Adda independently:

NEW IN v16:
1. Address Tag Dropdown (My Saved Addresses):
   - Empty by default; options: घर (Home), ऑफिस (Office), दोस्त का घर, पत्नी का घर, दुकान (Shop), अन्य (Other - custom input).
2. Auto-Verify 6-Digit Pincode (Manual Verify button removed):
   - Automatically verifies on 6th digit, auto-fills State/District/Post Office, and blocks non-serviceable pincodes.
3. Product Description & Product Image (Catalog Thumbnail):
   - Admin can add/edit optional description (e.g., 8 pcs, ~200g) and upload an image (auto-compressed to ~30-50 KB Base64).
   - Customer app shows crisp catalog cards with thumbnail + description.
4. Modern Free Map Package (Parsathua, Rohtas, Bihar locked):
   - CartoDB Voyager modern clean map theme + Free Satellite toggle (Esri World Imagery).
   - Center fixed bouncing pin (Zomato/Swiggy style) — move the map underneath to pick exact spot.
   - Local Autocomplete Search dropdown (Nominatim viewbox around Parsathua).
   - Delivery Range Circle (8 km) + live distance from Parsathua Chowk & In-Zone / Out-of-Range alert.
5. Google Maps Share Location Link:
   - Optional field on both Saved Addresses & Checkout.
   - Automatically centers map if coordinates are inside the link; shown as clickable link in Admin order card.

ALREADY INCLUDED FROM v3:
- Dynamic Create Shop tab (name, location, 2-3 line desc, timing, OPEN/CLOSED toggle, delete safety warning)
- Shop-wise Products & Menu (Select Shop dropdown, Edit, Mark Out of Stock / In Stock)
- Customer Home Shop Cards (No dropdown), Multi-Shop Cart & Single Order Card with shop-wise headings in Admin
- Gentle Location Permission Poke (Allow/Later) + silent Device Location on every order (never blocks order)
- Firestore Base64 Voice Note & Screenshot, Admin Cleanup button + 10-day reminder, OCR & Minor Pin Mismatch flags, Fraud Alerts, Customers Directory, Roads & Pincodes, Pay Now / COD switches, 6-Dot Tracker, Support Tickets.

SETUP:
1. Open firebase-config.js and fill in your real Firebase Project keys and UPI ID.
2. Paste firestore.rules into Firebase Console -> Firestore Database -> Rules and Publish.
3. Upload all 7 files to GitHub / Netlify hosting.

NEW IN v16:
- Big Momo Adda welcome banner on the entry screen.
- Separate Login and Sign Up tabs/windows.
- Sign Up collects Full Name, 10-digit Mobile Number, Email ID, and Create Password, and saves them to Firestore immediately.
- Real-time duplicate email check before clicking Sign Up; disables Sign Up button if email is already registered (avoids unnecessary Firebase writes).
- After Sign Up, displays a success message asking the user to go to the Login tab and log in with the same email & password.
- Hosted for GitHub Pages (add your `username.github.io` domain to Firebase Console -> Authentication -> Settings -> Authorized domains).

NEW IN v16 (FINAL):
- Strict Full Name validation: alphabets & spaces only (A-Z, a-z), max 15 characters total.
- Strict Mobile Number validation: 10 digits only (0-9), must start with 6, 7, 8, or 9.
- Strict Email domain format validation (e.g., @gmail.com, @yahoo.com, @hotmail.com).
- Automatic Firebase Email Verification Link sent on Sign Up with clear notification.
- Strict Login Gate: Login button stays LOCKED/DISABLED until email verification is confirmed (green status via "Check Verification Status").
- 24-Hour Anti-Spam Cooldown Timer on "Resend Verification Link" (max 1 link per 24 hours; hidden if already verified).

NEW IN v16 (FINAL):
- Exact Kitchen/Center Coordinates locked to Madhuban Sweets, Parsathua (25.2104936, 83.8092923).
- Delivery Radius set to 2 km (2000m) with strict maxBounds lock (viscosity 1.0) so pointer stays inside the 2 km zone.
- Fixed Refresh Flash (FOUC): Added MOMO ADDA Splash Screen and hid #auth-box by default until Firebase Auth resolves.
- Added v16 CSS classes for Colorful Shop Banner cards, 2x2 Product Grid (Matrix), and Row-wise My Account menu.

NEW IN v16:
- Added Password Show/Hide Eye Toggle (👁️ / 🙈) on all 3 password inputs:
  1. Customer Login (index.html)
  2. Customer Sign Up (index.html)
  3. Admin Login (admin.html)
- Includes all previous v7 features: Exact Madhuban Sweets Parsathua center (25.2104936, 83.8092923), 2 km locked radius (maxBoundsViscosity: 1.0), Splash Screen FOUC fix, v7 Banner/Grid/Row-wise CSS, and strict v6 Email Verification + 24h cooldown.

FIXED IN v16:
- Actually updated firebase-config.js LOCAL_CENTER to:
    lat: 25.2104936, lng: 83.8092923, deliveryRadiusKm: 2
- Actually updated index.html CENTER_LAT / CENTER_LNG / DELIVERY_RADIUS_KM fallbacks.
- Tightened LOCAL_BOUNDS from ~15 km (±0.14°) to exact ~2 km (±0.018° lat, ±0.020° lng) with minZoom: 14 and maxBoundsViscosity: 1.0 so pointer/map cannot slide outside the 2 km zone.
- Updated remoteOrderThresholdKm to 2.

FIXED IN v16:
- Removed CartoDB basemap (which started showing 'API KEY REQUIRED carto.com/basemaps/apikey' watermark).
- Replaced street map tile layer with free OpenStreetMap (tile.openstreetmap.org) — no API key required.
- Satellite view (Esri World Imagery) continues to work without any API key.

FIXED IN v16:
- Actually wired up the 2x2 Product Grid (product-grid-v7) and large-image Product Card (product-card-v7) inside #product-list and renderProducts() in index.html.
- Replaced old 68x68px row-wise thumbnail with full-width 125px height top image card in a 2-column matrix.

FIXED IN v16:
- Disabled automatic geolocation capture on page load/refresh. Device location is now captured ONLY when placing an order (or tapping 'मेरी लोकेशन' on the map).
- Persisted activeShopId in localStorage ('momo_adda_active_shop') so refreshing the page while inside a shop keeps the user inside that same shop instead of kicking them back to the shop list.

NEW IN v16:
- Default UPI ID in firebase-config.js updated to: chacha.g@ybl
- Triple-location capture on Place Order (silent for customer):
    1. Delivery Location (selected address / map pin — shown to customer & admin)
    2. Device Live GPS (captured only on Place Order if allowed — shown only in admin.html)
    3. Order Public IP (api.ipify.org — shown only in admin.html)
- Voice note helper text rewritten in clean, simple Hindi (removed Firestore/Base64/KB mentions).
- Colorful Shop Banner cards in index.html (supports bannerBase64 photo if set, otherwise automatic theme gradient + emoji for Momo/Fast Food and Farm/Egg/Chicken shops).
- Includes all previous v15 features: OpenStreetMap (no API key watermark), Madhuban Sweets Parsathua center (25.2104936, 83.8092923), 2 km locked radius, 2x2 product grid, Splash screen FOUC fix, Active Shop persistence in localStorage, and all 3 Password Eye Toggles.
