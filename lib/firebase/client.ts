import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "AIzaSyC0rETICZ-hPQZkytraX4Gjo1J5KC-Mltk",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "stox-vera.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "stox-vera",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "stox-vera.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "745037940672",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "1:745037940672:web:fd11a263e469098feeaa25",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? "G-LHP4YVT3FW"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const clientAuth = getAuth(app);
