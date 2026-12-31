// Momo Adda v18 - Firebase Configuration (ES Module)
// बस नीचे अपनी असली Firebase keys पेस्ट कर दें — बाकी सब तैयार है।
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDu1Hr6rAdEZpjvUYIY34LjOVYXLU6cBE8",
  authDomain: "momo-adda-a2890.firebaseapp.com",
  projectId: "momo-adda-a2890",
  storageBucket: "momo-adda-a2890.firebasestorage.app",
  messagingSenderId: "635254831778",
  appId: "1:635254831778:web:f1ddb71cccfc893198f5fb",
  measurementId: "G-6MYEV7D298"
};

export const APP_CONFIG = {
  appName: "MOMO ADDA",
  defaultUpi: "chacha.g@ybl",
  shopCenterLat: 25.2104936,
  shopCenterLng: 83.8092923,
  maxDeliveryRadiusKm: 3.0,
  deliveryCharge: 20,
  freeDeliveryAbove: 299
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
