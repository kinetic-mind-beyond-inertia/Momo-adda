// Firebase Configuration for Momo Adda
// Replace the placeholder values below with your actual Firebase Project Config
export const firebaseConfig = {
  apiKey: "AIzaSyDu1Hr6rAdEZpjvUYIY34LjOVYXLU6cBE8",
  authDomain: "momo-adda-a2890.firebaseapp.com",
  projectId: "momo-adda-a2890",
  storageBucket: "momo-adda-a2890.firebasestorage.app",
  messagingSenderId: "635254831778",
  appId: "1:635254831778:web:f1ddb71cccfc893198f5fb",
  measurementId: "G-6MYEV7D298"
};

// Admin Email List (only these emails can log in to admin.html)
export const ADMIN_EMAILS = [
  "nadeem786akhter@gmail.com"
];

// Default Store Settings (overridden by Firestore settings/store if present)
export const DEFAULT_STORE_SETTINGS = {
  upiId: "chacha.g@ybl",
  upiPayeeName: "Momo Adda",
  remoteOrderThresholdKm: 3,
  enablePayNow: true,
  enableCOD: true
};

// Local Area Map Center: Madhuban Sweets, Parsathua, Rohtas, Bihar
export const LOCAL_CENTER = {
  lat: 25.2104936,
  lng: 83.8092923,
  deliveryRadiusKm: 4
};
