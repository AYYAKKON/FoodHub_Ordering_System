import { db } from "./firebase.js";
import { doc, getDoc } from
  "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* LOGIN CHECK */
const email = localStorage.getItem("loggedInUser");

if (!email) {
  alert("Please login");
  window.location.href = "index.html";
}

/* FETCH USER NAME */
const userSnap = await getDoc(doc(db, "users", email));
if (userSnap.exists()) {
  document.getElementById("welcomeUser").innerText =
    `Welcome, ${userSnap.data().name}`;
}

/* OLD FUNCTIONS */
window.selectHotel = function (hotel) {
  localStorage.setItem("hotel", hotel);
  window.location.href = "foods.html";
};

window.goToHistory = function () {
  window.location.href = "history.html";
};
window.logout = function () {
  localStorage.clear();   // or removeItem("loggedInUser")
  window.location.href = "index.html";
};
