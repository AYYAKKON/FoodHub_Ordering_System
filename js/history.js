import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const email = localStorage.getItem("loggedInUser");

if (!email) {
  alert("Please login");
  window.location.href = "index.html";
}

const historyList = document.getElementById("historyList");

/* Pending */
const pQ = query(
  collection(db, "orders"),
  where("userId", "==", email)
);
const pSnap = await getDocs(pQ);
pSnap.forEach(d => render(d.data()));

/* History */
const hQ = query(
  collection(db, "order_history"),
  where("userId", "==", email)
);
const hSnap = await getDocs(hQ);
hSnap.forEach(d => render(d.data()));

function render(d) {
  historyList.innerHTML += `
    <div class="history-card">
      <h3>${d.food}</h3>
      <p>Hotel: ${d.hotel}</p>
      <p>Price: ₹${d.price}</p>
      <span class="status ${d.status.toLowerCase()}">${d.status}</span>
    </div>
  `;
}
