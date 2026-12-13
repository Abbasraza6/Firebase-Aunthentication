import {auth,GoogleAuthProvider,onAuthStateChanged,signInWithEmailAndPassword,signInWithPopup} from "./firebaseConfig.js";

const googleProvider = new GoogleAuthProvider();
const loginForm = document.querySelector("#login-form");
const googleBtn = document.querySelector("#siginGoogle-btn");
const errorMsg = document.querySelector("#error-msg");

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.replace("dashboard.html");
  }
});

const signinUser = async (e) => {
  e.preventDefault();
  errorMsg.innerText = "";

  const email = document.querySelector("#login-email").value.trim();
  const password = document.querySelector("#login-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.replace("dashboard.html");
  } catch (error) {
    errorMsg.innerText = error.message;
  }
};

const googleSignIn = async () => {
  errorMsg.innerText = "";

  try {
    await signInWithPopup(auth, googleProvider);
    window.location.replace("dashboard.html");
  } catch (error) {
    errorMsg.innerText = error.message;
  }
};

loginForm.addEventListener("submit", signinUser);
googleBtn.addEventListener("click", googleSignIn);