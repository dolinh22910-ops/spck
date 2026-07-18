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

//Hiện Thanh Menu
const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".dropdown-menu");

btn.addEventListener("click", () => {
  menu.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".menu-container")) {
    menu.classList.remove("show");
  }
});

window.admin = function () {
  window.location.href = "admin.html";
};

//Chuyển Trang Môn Học
window.goToSubject = function (subject) {
  localStorage.setItem("subject", subject);
  window.location.href = "index.html";
};

//Sau Đăng Kí/ Đăng Nhập
const currentUser = localStorage.getItem("currentUser");

if (currentUser) {
  document.getElementById("nav-register").style.display = "none";
  document.getElementById("nav-login").style.display = "none";

  document.getElementById("nav-shop").style.display = "block";
  document.getElementById("nav-cart").style.display = "block";
}