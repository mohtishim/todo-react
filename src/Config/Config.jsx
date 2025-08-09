// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdnrV9_HLbQR_rF2wrN-0Cy8nfYZJ0NjI",
  authDomain: "fir-auth-e73d6.firebaseapp.com",
  projectId: "fir-auth-e73d6",
  storageBucket: "fir-auth-e73d6.firebasestorage.app",
  messagingSenderId: "4332779561",
  appId: "1:4332779561:web:e7cc1e844a6dab851c4438"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
