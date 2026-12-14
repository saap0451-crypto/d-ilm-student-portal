
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// D-ilm Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCuNU-fp_Vh1cBZXIqjbpmSrAQ-X-MQ4s8",
  authDomain: "d-ilm-students-portel.firebaseapp.com",
  projectId: "d-ilm-students-portel",
  storageBucket: "d-ilm-students-portel.firebasestorage.app",
  messagingSenderId: "325363747660",
  appId: "1:325363747660:web:26804fd46b431b2eb75de9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

console.log("D-ilm Firebase connected!");

// STUDENT REGISTRATION
window.registerStudent = async (email, password) => {
  try {
    email = email.trim();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return null;
    }

    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    alert("Registration successful! Welcome to D-ilm.");

    return result.user;

  } catch (error) {
    alert(error.message);
    return null;
  }
};

// STUDENT LOGIN
window.loginStudent = async (email, password) => {
  try {
    email = email.trim();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return null;
    }

    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    alert("Login successful! Welcome to D-ilm.");

    return result.user;

  } catch (error) {
    alert(error.message);
    return null;
  }
};

// STUDENT LOGOUT
window.logoutStudent = async () => {
  try {
    await signOut(auth);

    alert("You have logged out successfully.");

    window.showStudentLogin();

  } catch (error) {
    alert(error.message);
  }
};

// CHECK STUDENT LOGIN STATUS
onAuthStateChanged(auth, (user) => {

  const dashboard =
    document.getElementById("studentDashboard");

  const portal =
    document.getElementById("portal");

  if (user) {

    console.log("Logged in student:", user.email);

    // Open dashboard automatically
    if (typeof window.showStudentDashboard === "function") {
      window.showStudentDashboard(user);
    }

  } else {

    console.log("No student logged in.");

    // Hide dashboard if student is logged out
    if (dashboard) {
      dashboard.style.display = "none";
    }

    // Show login/registration portal
    if (portal) {
      portal.style.display = "block";
    }
  }
});
