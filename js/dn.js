import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
    getAuth,
    signInWithEmailAndPassword // Đổi từ createUser sang signIn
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


let emailElement = document.getElementById("email");
let passElement = document.getElementById("password");
const form = document.querySelector("form");

function handleLogin(event) {
    event.preventDefault();

    let email = emailElement.value.trim();
    let password = passElement.value.trim();

    // Thực hiện đăng nhập
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            localStorage.setItem("currentUser", "true");

            alert("Đăng nhập thành công!");
            window.location.href = "main.html";
        })
        .catch((error) => {
            if (error.code === 'auth/invalid-credential') {
                alert("Email hoặc mật khẩu không chính xác!");
            } else {
                alert("Đã xảy ra lỗi: " + error.message);
            }
            console.log(error.code);
        });
}

form.addEventListener("submit", handleLogin);