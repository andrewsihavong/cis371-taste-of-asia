// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDXy-5A-X2SRbzEqh76AfAnJvtwJ1fU5ec",
  authDomain: "taste-of-asia-d53e4.firebaseapp.com",
  projectId: "taste-of-asia-d53e4",
  storageBucket: "taste-of-asia-d53e4.firebasestorage.app",
  messagingSenderId: "868482318788",
  appId: "1:868482318788:web:6b65137ce99fae31e3e491",
  measurementId: "G-CE4CV57Y52",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
