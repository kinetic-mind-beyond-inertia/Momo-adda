// Momo Adda - Firebase Configuration
// Replace these values with your actual Firebase Project Config from:
// Firebase Console > Project Settings > Your apps > Web app
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Admin Emails allowed to access admin.html
export const ADMIN_EMAILS = [
  "nadeem786akhter@gmail.com"
];

// Default Store UPI Details (can also be overridden from Admin Panel > Settings)
export const DEFAULT_STORE_SETTINGS = {
  storeName: "Momo Adda",
  upiId: "YOUR_UPI_ID@okaxis",
  upiPayeeName: "Momo Adda",
  codEnabled: false,
  remoteOrderThresholdKm: 7,
  requireLiveLocationOnCheckout: true,
  screenshotRetentionDays: 20
};
