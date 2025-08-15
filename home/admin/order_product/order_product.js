
// // import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
// // import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
// import { app } from 'http://127.0.0.1:5500/firebase/firebase.js';
// import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";

// import { getDatabase, ref as dbRef, set } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";
// // Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyAaVIIjcgn-QVVLrOSiW1DswoQSxqB_xjY",
//   authDomain: "egytour-492d1.firebaseapp.com",
//   databaseURL: "https://egytour-492d1-default-rtdb.firebaseio.com",
//   projectId: "egytour-492d1",
//   storageBucket: "egytour-492d1.appspot.com",
//   messagingSenderId: "808330931692",
//   appId: "1:808330931692:web:6d906a0692b49e72ea24c9",
//   measurementId: "G-T2NRPV1JKE"
// };

// // Init Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// // DOM Elements
// const tableBody = document.querySelector("#ordersTable tbody");
// const detailsPanel = document.getElementById("orderDetailsPanel");
// const closeDetailsBtn = document.getElementById("closeDetails");
// const searchInput = document.getElementById("searchInput");
// const selectAllCheckbox = document.getElementById("selectAll");

// let ordersData = [];

// // Get badge style by status
// function getStatusBadgeClass(status) {
//   switch (status?.toLowerCase()) {
//     case "paid": return "bg-paid";
//     case "delivered": return "bg-delivered";
//     case "completed": return "bg-completed";
//     default: return "bg-secondary text-white";
//   }
// }

// // Render orders
// function renderOrders(filter = "") {
//   tableBody.innerHTML = "";
//   const filtered = ordersData.filter(order =>
//     order.id.toLowerCase().includes(filter.toLowerCase()) ||
//     order.customer.name.toLowerCase().includes(filter.toLowerCase()) ||
//     order.customer.email.toLowerCase().includes(filter.toLowerCase())
//   );

//   filtered.forEach((order, index) => {
//     const tr = document.createElement("tr");
//     tr.dataset.index = index;
//     tr.innerHTML = `
//       <td><input type="checkbox" class="order-checkbox" /></td>
//       <td>${order.id}</td>
//       <td>
//         <div class="d-flex align-items-center gap-2">
//           <img src="${order.customer.image}" alt="${order.customer.name}" class="rounded-circle" style="width: 32px; height: 32px;">
//           <div>
//             <div>${order.customer.name}</div>
//             <small class="text-muted">${order.customer.email}</small>
//           </div>
//         </div>
//       </td>
//       <td><span class="badge ${getStatusBadgeClass(order.status)}">${order.status}</span></td>
//       <td>$${order.total.toFixed(2)}</td>
//       <td>${order.date}</td>
//       <td>
//         <button class="btn btn-sm btn-light details-btn" title="View Details">&#8230;</button>
//       </td>
//     `;
//     tableBody.appendChild(tr);
//   });

//   selectAllCheckbox.checked = false;
// }

// // Show order details
// function showDetails(order) {
//   document.getElementById("detailsOrderId").textContent = order.id;
//   const statusBadge = document.getElementById("detailsStatus");
//   statusBadge.textContent = order.status;
//   statusBadge.className = `badge ${getStatusBadgeClass(order.status)}`;
//   document.getElementById("detailsCustomerName").textContent = order.customer.name;
//   document.getElementById("detailsCustomerEmail").textContent = order.customer.email;
//   document.getElementById("detailsCustomerImage").src = order.customer.image;
//   document.getElementById("detailsTotal").textContent = order.total.toFixed(2);

//   const productsList = document.getElementById("detailsProducts");
//   productsList.innerHTML = "";
//   order.products.forEach(prod => {
//     const li = document.createElement("li");
//     li.className = "list-group-item d-flex align-items-center";
//     li.innerHTML = `
//       <img src="${prod.imageUrl}" alt="${prod.name}" class="me-2" style="width:40px;height:40px;">
//       <div>
//         <div>${prod.name}</div>
//         <small class="text-muted">$${prod.price}</small>
//       </div>
//     `;
//     productsList.appendChild(li);
//   });

//   detailsPanel.classList.add("open");
// }

// // Fetch orders from Firestore
// async function loadOrders() {
//   const querySnapshot = await getDocs(collection(db, "orders"));
//   ordersData = querySnapshot.docs.map(doc => doc.data());
//   renderOrders();
// }

// // Events
// searchInput.addEventListener("input", e => renderOrders(e.target.value));

// tableBody.addEventListener("click", e => {
//   if (e.target.classList.contains("details-btn")) {
//     const row = e.target.closest("tr");
//     const orderIndex = row.dataset.index;
//     showDetails(ordersData[orderIndex]);
//   }
// });

// closeDetailsBtn.addEventListener("click", () => {
//   detailsPanel.classList.remove("open");
// });

// selectAllCheckbox.addEventListener("change", function () {
//   document.querySelectorAll(".order-checkbox").forEach(cb => cb.checked = selectAllCheckbox.checked);
// });

// // Init load
// loadOrders();


import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-storage.js";
import { getDatabase, ref as dbRef, set } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAaVIIjcgn-QVVLrOSiW1DswoQSxqB_xjY",
  authDomain: "egytour-492d1.firebaseapp.com",
  databaseURL: "https://egytour-492d1-default-rtdb.firebaseio.com",
  projectId: "egytour-492d1",
  storageBucket: "egytour-492d1.appspot.com",
  messagingSenderId: "808330931692",
  appId: "1:808330931692:web:6d906a0692b49e72ea24c9",
  measurementId: "G-T2NRPV1JKE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const tableBody = document.querySelector("#ordersTable tbody");
const detailsPanel = document.getElementById("orderDetailsPanel");
const closeDetailsBtn = document.getElementById("closeDetails");
const searchInput = document.getElementById("searchInput");
const selectAllCheckbox = document.getElementById("selectAll");

let ordersData = [];

function getStatusBadgeClass(status) {
  switch (status?.toLowerCase()) {
    case "paid": return "bg-paid";
    case "delivered": return "bg-delivered";
    case "completed": return "bg-completed";
    default: return "bg-secondary text-white";
  }
}

function renderOrders(filter = "") {
  tableBody.innerHTML = "";
  const filtered = ordersData.filter(order =>
    order.id.toLowerCase().includes(filter.toLowerCase()) ||
    order.customer.name.toLowerCase().includes(filter.toLowerCase()) ||
    order.customer.email.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach((order, index) => {
    const tr = document.createElement("tr");
    tr.dataset.index = index;
    tr.innerHTML = `
      <td><input type="checkbox" class="order-checkbox" /></td>
      <td>${order.id}</td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <img src="${order.customer.image}" alt="${order.customer.name}" class="rounded-circle" style="width: 32px; height: 32px;">
          <div>
            <div>${order.customer.name}</div>
            <small class="text-muted">${order.customer.email}</small>
          </div>
        </div>
      </td>
      <td><span class="badge ${getStatusBadgeClass(order.status)}">${order.status}</span></td>
      <td>$${order.total.toFixed(2)}</td>
      <td>${order.date}</td>
    `;
    tableBody.appendChild(tr);
  });

  selectAllCheckbox.checked = false;
}

function showDetails(order) {
  document.getElementById("detailsOrderId").textContent = order.id;
  const statusBadge = document.getElementById("detailsStatus");
  statusBadge.textContent = order.status;
  statusBadge.className = `badge ${getStatusBadgeClass(order.status)}`;
  document.getElementById("detailsCustomerName").textContent = order.customer.name;
  document.getElementById("detailsCustomerEmail").textContent = order.customer.email;
  document.getElementById("detailsCustomerImage").src = order.customer.image;
  document.getElementById("detailsTotal").textContent = order.total.toFixed(2);

  const productsList = document.getElementById("detailsProducts");
  productsList.innerHTML = "";
  order.products.forEach(prod => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex align-items-center";
    li.innerHTML = `
      <img src="${prod.imageUrl}" alt="${prod.name}" class="me-2" style="width:40px;height:40px;">
      <div>
        <div>${prod.name}</div>
        <small class="text-muted">$${prod.price}</small>
      </div>
    `;
    productsList.appendChild(li);
  });

  // Show the whole panel
  detailsPanel.style.display = "block";
}

async function loadOrders() {
  const querySnapshot = await getDocs(collection(db, "orders"));
  ordersData = querySnapshot.docs.map(doc => doc.data());
  renderOrders();
}

searchInput.addEventListener("input", e => renderOrders(e.target.value));

tableBody.addEventListener("click", e => {
  // Ignore checkbox clicks
  if (e.target.type === "checkbox") return;

  const row = e.target.closest("tr");
  if (!row) return;
  const orderIndex = row.dataset.index;
  if (orderIndex !== undefined) {
    showDetails(ordersData[orderIndex]);
  }
});

closeDetailsBtn.addEventListener("click", () => {
  detailsPanel.style.display = "none";
});

selectAllCheckbox.addEventListener("change", function () {
  document.querySelectorAll(".order-checkbox").forEach(cb => cb.checked = selectAllCheckbox.checked);
});

loadOrders();