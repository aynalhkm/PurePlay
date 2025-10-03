// firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  setPersistence, 
  browserLocalPersistence 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { GoogleAuthProvider } from "firebase/auth";

// ✅ Your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBS_N0UGaISIMlA4gGCr2j3bxg3Pte7mVY",
  authDomain: "first-app-c9fc0.firebaseapp.com",
  databaseURL: "https://first-app-c9fc0-default-rtdb.firebaseio.com",
  projectId: "first-app-c9fc0",
  storageBucket: "first-app-c9fc0.firebasestorage.app",
  messagingSenderId: "749200193163",
  appId: "1:749200193163:web:8c8d168b34c71f3914468e",
  measurementId: "G-3WZ1GBHBST"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth, Firestore, Storage
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// ✅ Force persistence (desktop + mobile)
setPersistence(auth, browserLocalPersistence).catch((err) =>
  console.error("Persistence error:", err)
);

// ✅ Google provider
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider };
