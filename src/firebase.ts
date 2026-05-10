import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDEunqwEamZ5ADxbqvWNpNCfgGe-0qJ9t8",
  authDomain: "vivah--biodata.firebaseapp.com",
  projectId: "vivah--biodata",
  storageBucket: "vivah--biodata.firebasestorage.app",
  messagingSenderId: "503277503936",
  appId: "1:503277503936:web:b575e0026eb37d5be9f425",
  measurementId: "G-2BKQ2314H1"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);