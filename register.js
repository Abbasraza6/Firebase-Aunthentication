import {auth,createUserWithEmailAndPassword,onAuthStateChanged,signOut,addDoc,collection,db} from "./firebaseConfig.js";

let isRegisterState = false;
const registerForm = document.querySelector("#register-form");
const errorMsg = document.querySelector("#error-msg");

onAuthStateChanged(auth, (user) => {
  if (user && !isRegisterState) {
    window.location.replace("dashboard.html");
  }
});

const registerUser = async (e) => {
  e.preventDefault();
  errorMsg.innerText = "";

  const email = document.querySelector("#reg-email").value.trim();
  const password = document.querySelector("#reg-password").value;

  try {
    isRegisterState = true;
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await addDoc(collection(db, "users"), {
      displayName: user?.displayName || null,
      email: user?.email,
      contact: user?.phoneNumber || null,
      user_id: user?.uid
    });

    await signOut(auth);
    window.location.replace("index.html");
  } catch (error) {
    isRegisterState = false;
    errorMsg.innerText = error.message;
  }
};

registerForm.addEventListener("submit", registerUser);