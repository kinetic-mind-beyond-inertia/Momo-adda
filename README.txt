MOMO ADDA - COMPLETE FINAL PACKAGE (v12)
=========================================
Includes ALL 7 files required to run Momo Adda independently:

NEW IN v12:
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

NEW IN v12:
- Big Momo Adda welcome banner on the entry screen.
- Separate Login and Sign Up tabs/windows.
- Sign Up collects Full Name, 10-digit Mobile Number, Email ID, and Create Password, and saves them to Firestore immediately.
- Real-time duplicate email check before clicking Sign Up; disables Sign Up button if email is already registered (avoids unnecessary Firebase writes).
- After Sign Up, displays a success message asking the user to go to the Login tab and log in with the same email & password.
- Hosted for GitHub Pages (add your `username.github.io` domain to Firebase Console -> Authentication -> Settings -> Authorized domains).

NEW IN v12 (FINAL):
- Strict Full Name validation: alphabets & spaces only (A-Z, a-z), max 15 characters total.
- Strict Mobile Number validation: 10 digits only (0-9), must start with 6, 7, 8, or 9.
- Strict Email domain format validation (e.g., @gmail.com, @yahoo.com, @hotmail.com).
- Automatic Firebase Email Verification Link sent on Sign Up with clear notification.
- Strict Login Gate: Login button stays LOCKED/DISABLED until email verification is confirmed (green status via "Check Verification Status").
- 24-Hour Anti-Spam Cooldown Timer on "Resend Verification Link" (max 1 link per 24 hours; hidden if already verified).

NEW IN v12 (FINAL):
- Exact Kitchen/Center Coordinates locked to Madhuban Sweets, Parsathua (25.2104936, 83.8092923).
- Delivery Radius set to 2 km (2000m) with strict maxBounds lock (viscosity 1.0) so pointer stays inside the 2 km zone.
- Fixed Refresh Flash (FOUC): Added MOMO ADDA Splash Screen and hid #auth-box by default until Firebase Auth resolves.
- Added v12 CSS classes for Colorful Shop Banner cards, 2x2 Product Grid (Matrix), and Row-wise My Account menu.

NEW IN v12:
- Added Password Show/Hide Eye Toggle (👁️ / 🙈) on all 3 password inputs:
  1. Customer Login (index.html)
  2. Customer Sign Up (index.html)
  3. Admin Login (admin.html)
- Includes all previous v7 features: Exact Madhuban Sweets Parsathua center (25.2104936, 83.8092923), 2 km locked radius (maxBoundsViscosity: 1.0), Splash Screen FOUC fix, v7 Banner/Grid/Row-wise CSS, and strict v6 Email Verification + 24h cooldown.

FIXED IN v12:
- Actually updated firebase-config.js LOCAL_CENTER to:
    lat: 25.2104936, lng: 83.8092923, deliveryRadiusKm: 2
- Actually updated index.html CENTER_LAT / CENTER_LNG / DELIVERY_RADIUS_KM fallbacks.
- Tightened LOCAL_BOUNDS from ~15 km (±0.14°) to exact ~2 km (±0.018° lat, ±0.020° lng) with minZoom: 14 and maxBoundsViscosity: 1.0 so pointer/map cannot slide outside the 2 km zone.
- Updated remoteOrderThresholdKm to 2.
