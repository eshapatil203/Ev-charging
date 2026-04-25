import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBe01QJ0DI1jg-bZ3QjKqQ7WlxrYYL08Sg",
  authDomain: "evcharge-8d942.firebaseapp.com",
  projectId: "evcharge-8d942",
  storageBucket: "evcharge-8d942.firebasestorage.app",
  messagingSenderId: "249866991315",
  appId: "1:249866991315:web:b0c6dc48c93e4e17074626",
  measurementId: "G-VJDXSK3JVD"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();