
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAAHi4VcoO58QtY1jcd_WMWRD_fHbVIuA4",
  authDomain: "food-order-620bf.firebaseapp.com",
  projectId: "food-order-620bf",
  storageBucket: "food-order-620bf.firebasestorage.app",
  messagingSenderId: "414084284277",
  appId: "1:414084284277:web:0d0036cf20723f89f0dd3c",
  measurementId: "G-1RNMM05LYD"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

