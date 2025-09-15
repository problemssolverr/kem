// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";
// import { getAuth, signInAnonymously } from "firebase/auth";
// import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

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
// const auth = getAuth();

// // Export Firestore & Storage
// export const db = getFirestore(app);
// export const storage = getStorage(app);
// // export const auth = getAuth(app);

// signInWithEmailAndPassword(auth, "your-email@example.com", "yourPassword123")
//   .then(userCredential => {
//     console.log("Signed in:", userCredential.user.uid);
//   })
//   .catch(err => console.error("Login error:", err));






// // src/firebase.js
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";
// import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBoKONT6Xxox98boIT0OThHEoLPrn0P0W8",
//   authDomain: "kemweb-e5abb.firebaseapp.com",
//   projectId: "kemweb-e5abb",
//   storageBucket: "kemweb-e5abb.firebasestorage.app", // ✅ FIXED
//   messagingSenderId: "222185391100",
//   appId: "1:222185391100:web:a1ba3948825bd33d652879"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Services
// export const db = getFirestore(app);
// export const storage = getStorage(app);
// export const auth = getAuth(app);

// // 🔑 Email/password login
// signInWithEmailAndPassword(auth, "your-email@example.com", "yourPassword123")
//   .then(userCredential => {
//     console.log("Signed in:", userCredential.user.uid);
//   })
//   .catch(err => console.error("Login error:", err));







// src/firebase.js










import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// ✅ Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoKONT6Xxox98boIT0OThHEoLPrn0P0W8",
  authDomain: "kemweb-e5abb.firebaseapp.com",
  projectId: "kemweb-e5abb",
  storageBucket: "kemweb-e5abb.firebasestorage.app", // 🔥 fixed: remove `.firebasestorage.app`
  messagingSenderId: "222185391100",
  appId: "1:222185391100:web:a1ba3948825bd33d652879"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// ✅ Google Provider
export const googleProvider = new GoogleAuthProvider();
