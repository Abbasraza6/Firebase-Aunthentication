import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-analytics.js";
import {GoogleAuthProvider,signInWithPopup,onAuthStateChanged,sendPasswordResetEmail,deleteUser,getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import {getFirestore,collection,getDocs,addDoc,deleteDoc,doc,updateDoc,onSnapshot,query,where} from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCkNHRiGTF24fC32bCxyVX-mTBHMgPLros",
  authDomain: "my-app-c202f.firebaseapp.com",
  projectId: "my-app-c202f",
  storageBucket: "my-app-c202f.firebasestorage.app",
  messagingSenderId: "800562108368",
  appId: "1:800562108368:web:57ad698ff3254aad9d4bd5",
  measurementId: "G-P1S9C6WK2Z"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export {onAuthStateChanged,signInWithPopup,GoogleAuthProvider,sendPasswordResetEmail,deleteUser,signOut,auth,getAuth,signInWithEmailAndPassword,createUserWithEmailAndPassword,collection,getDocs,db,addDoc,deleteDoc,doc,updateDoc,onSnapshot,query,where};