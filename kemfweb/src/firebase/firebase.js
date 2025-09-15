// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBoKONT6Xxox98boIT0OThHEoLPrn0P0W8",
//   authDomain: "kemweb-e5abb.firebaseapp.com",
//   projectId: "kemweb-e5abb",
//   storageBucket: "kemweb-e5abb.firebasestorage.app", // 👈 fix this
//   messagingSenderId: "222185391100",
//   appId: "1:222185391100:web:a1ba3948825bd33d652879"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Export Firestore & Storage
// export const db = getFirestore(app);
// export const storage = getStorage(app);
















// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database"; // 👈 for presence

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoKONT6Xxox98boIT0OThHEoLPrn0P0W8",
  authDomain: "kemweb-e5abb.firebaseapp.com",
  projectId: "kemweb-e5abb",
  storageBucket: "kemweb-e5abb.firebasestorage.app", // ✅ fixed
  messagingSenderId: "222185391100",
  appId: "1:222185391100:web:a1ba3948825bd33d652879",
  databaseURL: "https://kemweb-e5abb-default-rtdb.firebaseio.com", // 👈 needed for presence
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const rtdb = getDatabase(app); // 👈 presence tracking
