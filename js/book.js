//Hiện Sách
const grid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");

let allBooks = [];

function renderBooks(books) {
  grid.innerHTML = "";

  books.forEach((book) => {
    grid.innerHTML += `
      <div class="book-card">
        <img src="${book.image}" alt="${book.title}">
        <div class="card-content">
          <h3>${book.title}</h3>
          <p>📚 ${book.type}</p>
          <p>📖 ${book.subject}</p>
          <p class="price">
            ${book.price.toLocaleString()} VNĐ
          </p>
          <button onclick="detail(${book.id})">
            Xem thêm
          </button>
        </div>
      </div>
    `;
  });
}

//Lấy JSON
fetch("book.json")
  .then((response) => response.json())
  .then((data) => {
    allBooks = data;
    renderBooks(allBooks);
  })
  .catch((error) => {
    console.log("Lỗi tải dữ liệu:", error);
  });

//Tìm Tiêu Đề
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  const filteredBooks = allBooks.filter((book) =>
    book.title.toLowerCase().includes(keyword)
  );

  renderBooks(filteredBooks);
});

// Chuyển sang trang chi tiết
window.detail = function (id) {
  window.location.href = `detail.html?id=${id}`;
};

//Đăng Xuất
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getAuth,
  signOut
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC8Y_n29tB0FU5C5emD5g3Vd7TatbaHUHc",
  authDomain: "coffee-manager-22dc3.firebaseapp.com",
  projectId: "coffee-manager-22dc3",
  storageBucket: "coffee-manager-22dc3.firebasestorage.app",
  messagingSenderId: "188753562972",
  appId: "1:188753562972:web:c30130612fd4fe8e120599",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.logout = function () {
  signOut(auth)
    .then(() => {
      localStorage.removeItem("currentUser");
      window.location.href = "main.html";
    })
    .catch((error) => {
      console.log("Lỗi đăng xuất:", error);
    });
};

//Thanh Menu
const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".dropdown-menu");

if (btn && menu) {
  btn.addEventListener("click", () => {
    menu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".menu-container")) {
      menu.classList.remove("show");
    }
  });
}

window.admin = function () {
  window.location.href = "admin.html";
};