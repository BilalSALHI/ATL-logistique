// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBTGOya__wDkMp9d5IUVmu0PKF_aSI5L20",
  authDomain: "atllogistique.firebaseapp.com",
  projectId: "atllogistique",
  storageBucket: "atllogistique.firebasestorage.app",
  messagingSenderId: "285896382280",
  appId: "1:285896382280:web:fc324acc4372977603457d",
  measurementId: "G-D4Z9TBQBJW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);