// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBltCw7M2TkBbSDqpoyul9WdGWNIOVJwAw",
  authDomain: "wavepuzzle-12cd5.firebaseapp.com",
  databaseURL: "https://wavepuzzle-12cd5-default-rtdb.firebaseio.com",
  projectId: "wavepuzzle-12cd5",
  storageBucket: "wavepuzzle-12cd5.firebasestorage.app",
  messagingSenderId: "91425731864",
  appId: "1:91425731864:web:3e305a0edccf5277e6da6d",
  measurementId: "G-F5X1MMK1N9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
