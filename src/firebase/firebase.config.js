// src/firebase/firebase.config.js

import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBclJHjCiMN67qBoWqIPyc0wxgU75ozLjg",
  authDomain: "sr-medicine-center-clint.firebaseapp.com",
  projectId: "sr-medicine-center-clint",
  storageBucket: "sr-medicine-center-clint.firebasestorage.app",
  messagingSenderId: "428672124111",
  appId: "1:428672124111:web:9f16a120a962c3c41b63ba"
};

const app = initializeApp(firebaseConfig);

export default app;
