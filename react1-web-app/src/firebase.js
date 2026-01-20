import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAAJAyZKK9kXBHTiueRSRElceGvb1mwTHk",
  authDomain: "supawat-login.firebaseapp.com",
  projectId: "supawat-login",
  storageBucket: "supawat-login.firebasestorage.app",
  messagingSenderId: "526353531946",
  appId: "1:526353531946:web:1da7cc58c7c2d4050faf53",
  measurementId: "G-G3S08124R5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);