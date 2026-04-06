// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKCuVt63cfro8Lajqx17O2bb_tTN8lhAY",
  authDomain: "lab2-crud-firebase.firebaseapp.com",
  projectId: "lab2-crud-firebase",
  storageBucket: "lab2-crud-firebase.firebasestorage.app",
  messagingSenderId: "332789532206",
  appId: "1:332789532206:web:c56062946e2ad52019c1bf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };