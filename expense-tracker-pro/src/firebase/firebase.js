// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration from the .env.local file
const firebaseConfig = {
  apiKey: "AIzaSyBr2Nvaqp_KT3F34-WAIfKep70nAhB7kAY",
  authDomain: "expensetracker-c94b7.firebaseapp.com",
  projectId: "expensetracker-c94b7",
  storageBucket: "expensetracker-c94b7.firebasestorage.app",
  messagingSenderId: "329140992885",
  appId: "1:329140992885:web:73bd899fe9d2b744af313c",
  measurementId: "G-8K13JECQE9"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the services you'll need
export const auth = getAuth(app);
export const db = getFirestore(app);