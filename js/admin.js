import { db } from "./firebase.js";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  getDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

/* Sections */
const pendingSection = document.getElementById("pendingSection");
const historySection = document.getElementById("historySection");

window.showPending = () => {
  pendingSection.style.display = "block";
  historySection.style.display = "none";
};

window.showHistory = () => {
  pendingSection.style.display = "none";
  historySection.style.display = "block";
};

/* ---------------- Pending Orders ---------------- */
const ordersDiv = document.getElementById("orders");

const pendingQuery = query(
  collection(db, "orders"),
  orderBy("createdAt", "asc")
);

onSnapshot(pendingQuery, snapshot => {
  ordersDiv.innerHTML = "";

  if (snapshot.empty) {
    ordersDiv.innerHTML = "<p>No pending orders</p>";
    return;
  }

  snapshot.forEach(docSnap => {
    const data = docSnap.data();

    ordersDiv.innerHTML += `
      <div class="admin-order-card">
        <h3>${data.food}</h3>
        <p><strong>User:</strong> ${data.userName || "Unknown User"}</p>
        <p><strong>Hotel:</strong> ${data.hotel}</p>
        <p><strong>Price:</strong> ₹${data.price}</p>

        <div class="admin-actions">
          <button class="confirm" onclick="updateOrder('${docSnap.id}', 'Confirmed')">Confirm</button>
          <button class="cancel" onclick="updateOrder('${docSnap.id}', 'Cancelled')">Cancel</button>
        </div>
      </div>
    `;
  });
});

/* ---------------- Order History ---------------- */
const historyDiv = document.getElementById("orderHistory");

const historyQuery = query(
  collection(db, "order_history"),
  orderBy("updatedAt", "desc")
);

onSnapshot(historyQuery, snapshot => {
  historyDiv.innerHTML = "";

  if (snapshot.empty) {
    historyDiv.innerHTML = "<p>No order history</p>";
    return;
  }

  snapshot.forEach(docSnap => {
    const data = docSnap.data();

    historyDiv.innerHTML += `
      <div class="admin-order-card history-card">
        <h3>${data.food}</h3>
        <p><strong>User:</strong> ${data.userName}</p>
        <p><strong>Hotel:</strong> ${data.hotel}</p>
        <p><strong>Price:</strong> ₹${data.price}</p>
        <span class="status ${data.status.toLowerCase()}">${data.status}</span>
      </div>
    `;
  });
});

/* ---------------- Update Order ---------------- */
window.updateOrder = async function (orderId, status) {
  const orderRef = doc(db, "orders", orderId);
  const orderSnap = await getDoc(orderRef);
  if (!orderSnap.exists()) return;

  const data = orderSnap.data();

  await addDoc(collection(db, "order_history"), {
    ...data,
    status,
    updatedAt: new Date()
  });

  await deleteDoc(orderRef);
};
window.logout = function () {
  localStorage.clear();   // or removeItem("loggedInUser")
  window.location.href = "index.html";
};
