MOMO ADDA - COMPLETE SETUP GUIDE
================================

Files Included:
1. index.html          - Customer ordering app
2. admin.html          - Admin dashboard (orders, fraud alerts, roads, pincodes, products)
3. firebase-config.js  - Put your Firebase Project keys and UPI ID here
4. firestore.rules     - Paste into Firebase Console > Firestore Database > Rules
5. storage.rules       - Paste into Firebase Console > Storage > Rules
6. lifecycle.json      - Optional Google Cloud Storage 20-day auto-delete rule

Quick Setup Steps:
1. Open firebase-config.js and replace YOUR_FIREBASE_API_KEY, YOUR_PROJECT_ID, YOUR_UPI_ID@okaxis.
2. In Firebase Console:
   - Enable Authentication (Email/Password).
   - Enable Firestore Database and paste firestore.rules.
   - Enable Storage and paste storage.rules.
3. Host index.html, admin.html, and firebase-config.js together on Netlify / Firebase Hosting.
4. Open admin.html and login with nadeem786akhter@gmail.com to add:
   - Serviceable Pincodes (e.g. 821108)
   - Dynamic Roads (e.g. सलथुआ रोड, कुदरा रोड, मोहनिया रोड)
   - Products for Momo Adda Shop One
