import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Paste your actual config object from step 3 here
const firebaseConfig = {
  apiKey: "AIzaSyBf49o4L9OtkDIYl9ZULJ45BIzj-ZzYx8s",
  authDomain: "fir-assignment-332b7.firebaseapp.com",
  projectId: "fir-assignment-332b7",
  storageBucket: "fir-assignment-332b7.firebasestorage.app",
  messagingSenderId: "672524177816",
  appId: "1:672524177816:web:858e5a1bba05406ffcdbed",
  measurementId: "G-GFFVC394MW"
};


const app = initializeApp(firebaseConfig);

// These are the "tools" you'll export to use in your components
export const auth = getAuth(app);
export const db = getFirestore(app);
