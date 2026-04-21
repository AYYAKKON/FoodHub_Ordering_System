import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  getDocs,
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* TOGGLE UI */
window.showRegister = function () {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
};

window.showLogin = function () {
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
};

/* REGISTER (Firestore only) */
window.register = async function () {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!name || !phone || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  // check already exists
  const q = query(
    collection(db, "users"),
    where("email", "==", email)
  );
  const snap = await getDocs(q);

  if (!snap.empty) {
    alert("Email already registered");
    return;
  }

  await setDoc(doc(db, "users", email), {
    name: name,
    phone: phone,
    email: email,
    password: password,   // ⚠️ plain text (for project only)
    role: email === "admin@foodorder.com" ? "admin" : "customer",
    createdAt: new Date()
  });

  alert("Account created successfully");
  showLogin();
};

/* LOGIN (Firestore only) */
window.login = async function () {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please enter email & password");
    return;
  }

  const q = query(
    collection(db, "users"),
    where("email", "==", email),
    where("password", "==", password)
  );

  const snap = await getDocs(q);

  if (snap.empty) {
    alert("Invalid email or password");
    return;
  }

  // store session
  localStorage.setItem("loggedInUser", email);

  // admin / customer redirect
  if (email === "admin@foodorder.com") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "customer.html";
  }
};
