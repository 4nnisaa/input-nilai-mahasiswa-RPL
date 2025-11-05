// js/firebaseConfig.js

// Import Firebase dari CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

// Konfigurasi Firebase kamu
const firebaseConfig = {
  apiKey: "AIzaSyAeQRxb6qQ72ZvGKoRGodgO_b2c6qqU1SY",
  authDomain: "input-nilai-mahasiswa-uin.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-uin",
  storageBucket: "input-nilai-mahasiswa-uin.firebasestorage.app",
  messagingSenderId: "332117178053",
  appId: "1:332117178053:web:e12ce60aa00b128b86e2ac",
  measurementId: "G-EH84G1SDHB"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
