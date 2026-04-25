import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDgzPHeV-1ItQtCnRt0XSLXm6Er2hb_KlU",
  authDomain: "krsna-bhakti-tracker-a5db9.firebaseapp.com",
  projectId: "krsna-bhakti-tracker-a5db9",
  storageBucket: "krsna-bhakti-tracker-a5db9.firebasestorage.app",
  messagingSenderId: "1013902825049",
  appId: "1:1013902825049:web:b3d98db9f2d46a58878348"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
