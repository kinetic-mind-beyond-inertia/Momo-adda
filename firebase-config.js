// Momo Adda - Firebase Configuration
// Replace these values with your actual Firebase Project Config from:
// Firebase Console > Project Settings > Your apps > Web app
export const firebaseConfig = {
  apiKey: "AIzaSyDu1Hr6rAdEZpjvUYIY34LjOVYXLU6cBE8",
  authDomain: "momo-adda-a2890.firebaseapp.com",
  projectId: "momo-adda-a2890",
  storageBucket: "momo-adda-a2890.firebasestorage.app",
  messagingSenderId: "635254831778",
  appId: "1:635254831778:web:f1ddb71cccfc893198f5fb",
  measurementId: "G-6MYEV7D298"
};

// Admin Emails allowed to access admin.html
export const ADMIN_EMAILS = [
  "nadeem786akhter@gmail.com"
];

// Default Store UPI Details (can also be overridden from Admin Panel > Settings)
export const DEFAULT_STORE_SETTINGS = {
  storeName: "Momo Adda",
  upiId: "chacha.g@ybl",
  upiPayeeName: "na",
  codEnabled: false,
  remoteOrderThresholdKm: 7,
  requireLiveLocationOnCheckout: true,
  screenshotRetentionDays: 20
};