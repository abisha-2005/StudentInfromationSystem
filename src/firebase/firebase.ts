import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCe6BxAhfnm3IG4N6ZzUbyCe8n3bpnpP6g",
  authDomain: "edutrack-fcbf9.firebaseapp.com",
  projectId: "edutrack-fcbf9",
  storageBucket: "edutrack-fcbf9.firebasestorage.app",
  messagingSenderId: "119316284259",
  appId: "1:119316284259:web:35dfad4c20d51727a74956"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);