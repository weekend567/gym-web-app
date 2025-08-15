// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
import {getFirestore} from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqZV1fsVYDlDh4oOeIUAhrIWE-Knf4OGk",
  authDomain: "gym-web-app-123.firebaseapp.com",
  projectId: "gym-web-app-123",
  storageBucket: "gym-web-app-123.firebasestorage.app",
  messagingSenderId: "462500737353",
  appId: "1:462500737353:web:ac573948380aa3f3362a98"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;