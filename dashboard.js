import {auth,collection,db,deleteUser,getDocs,onAuthStateChanged,sendPasswordResetEmail,signOut} from "./firebaseConfig.js";

const container = document.querySelector("#container");
let allUsers = [];
let currentUserProfile = null;
let current_uid = null;

const getAllUsersData = async () => {
  try {
    allUsers = [];
    const usersDataArray = await getDocs(collection(db, "users"));

    usersDataArray.forEach((doc) => {
      if (doc.data().user_id === current_uid) {
        currentUserProfile = doc.data();
      } else {
        allUsers.push(doc.data());
      }
    });
  } catch (error) {
    console.error(error);
  }
};

onAuthStateChanged(auth, (user) => {
  if (user) {
    current_uid = user.uid;
    document.querySelector("#acc-email").innerText = user.email;
    container.style.display = "block";
    getAllUsersData();
  } else {
    window.location.replace("index.html");
  }
});

const logoutUser = async () => {
  try {
    await signOut(auth);
    window.location.replace("index.html");
  } catch (error) {
    console.error(error);
  }
};

const deleteAccount = async () => {
  try {
    const user = auth.currentUser;
    await deleteUser(user);
    window.location.replace("index.html");
  } catch (error) {
    console.error(error);
  }
};

const resetPassword = async () => {
  try {
    const user = auth.currentUser;
    await sendPasswordResetEmail(auth, user.email);
    alert("Password reset email sent!");
  } catch (error) {
    console.error(error);
  }
};

document.querySelector("#resetPass-btn").addEventListener("click", resetPassword);
document.querySelector("#logout-btn").addEventListener("click", logoutUser);
document.querySelector("#deleteAcc-btn").addEventListener("click", deleteAccount);