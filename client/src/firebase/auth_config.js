import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCop-qSjy8D5y7-k51EbJ06eoOv81z-keE",
  authDomain: "rn-app-33013.firebaseapp.com",
  projectId: "rn-app-33013",
  storageBucket: "rn-app-33013.firebasestorage.app",
  messagingSenderId: "811840223369",
  appId: "1:811840223369:web:2c82bceb26e450e85a2e58",
  measurementId: "G-T0ZFJ5V873"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

setPersistence(auth, browserLocalPersistence)
  .then(() => console.log("Firebase persistence enabled"))
  .catch((err) => console.error("Persistence error:", err));

const provider = new GoogleAuthProvider();

export { auth, provider };

