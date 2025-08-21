// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcP2DxGp9EIkPK5L6NFvpaDbarn7ol6i0",
  authDomain: "todolist-86c48.firebaseapp.com",
  projectId: "todolist-86c48",
  storageBucket: "todolist-86c48.firebasestorage.app",
  messagingSenderId: "646869783832",
  appId: "1:646869783832:web:93ae797c1b379f4a80ba6d",
  measurementId: "G-BJRCX0CXZN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);