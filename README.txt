MOMO ADDA - UPDATED (FIRESTORE BASE64 + 10-DAY CLEANUP REMINDER)
=================================================================
Includes all 7 files required to run Momo Adda independently:
1. index.html          - Customer Web App (Saved Addresses with individual Map Pin & NO Voice Note; Checkout with individual Order Map Pin, individual Order Voice Note in Base64, & Auto-Compressed Screenshot Base64)
2. admin.html          - Admin Panel (Includes "Clean Voice Notes & Screenshots" button + 10-day cleanup reminder banner + plays Base64 audio & displays Base64 screenshots + opens order map pin)
3. firebase-config.js  - Firebase project configuration & default settings
4. firestore.rules     - Firestore Security Rules
5. storage.rules       - Firebase Storage Security Rules
6. lifecycle.json      - Optional 20-day auto-delete rule
7. README.txt          - Setup guide

SETUP STEPS:
1. Open firebase-config.js and fill in your real Firebase Project keys and UPI ID.
2. Upload all 7 files to your GitHub repository / hosting.
3. In Firebase Console -> Firestore Database -> Rules: Paste firestore.rules and Publish.
