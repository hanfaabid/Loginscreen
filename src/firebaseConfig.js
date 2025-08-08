// // firebaseConfig.js
// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//   apiKey: "AIzaSyAhU9_W_sBC4HD6Aa9Az9A10v_vrLmXE_k",
//   authDomain: "rnfirebase-c2238.firebaseapp.com",
//   projectId: "rnfirebase-c2238",
//   storageBucket: "rnfirebase-c2238.firebasestorage.app",
//   messagingSenderId: "590754426056",
//   appId: "1:590754426056:web:fce5f418daca13cd5589fd",
//   measurementId: "G-ESRX8SJHWH"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // Initialize Firestore DB
// const db = getFirestore(app);

// export { db };
// Import the functions you need from the SDKs you need
// src/firebaseConfig.js
//firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyCJeqRhS_hkxRiAu79eL4TeOGIkvHdyV-4",
  authDomain: "registration-89d6e.firebaseapp.com",
  projectId: "registration-89d6e",
  storageBucket: "registration-89d6e.firebasestorage.app",
  messagingSenderId: "790810672968",
  appId: "1:790810672968:web:b3ed5c7310cc407400fd7d",
  measurementId: "G-HR72FXBZNR"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
