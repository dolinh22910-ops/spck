import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword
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
let cfPassElement = document.getElementById("password1");

const form = document.querySelector("form");

function handleRegister(event) {
    event.preventDefault();

    let email = emailElement.value.trim();
    let password = passElement.value.trim();
    let password1 = cfPassElement.value.trim();

    // Kiểm tra khớp mật khẩu
    if (password !== password1) {
        alert("Mật khẩu nhập lại không khớp!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            localStorage.setItem("currentUser", "true");

            alert("Đăng ký thành công!");
            window.location.href = "main.html";
        })
        .catch((error) => {
            if (error.code === 'auth/email-already-in-use') {
                alert("Email này đã được sử dụng cho một tài khoản khác!");
            } else if (error.code === 'auth/weak-password') {
                alert("Mật khẩu quá yếu! Vui lòng nhập tối thiểu 6 ký tự.");
            } else if (error.code === 'auth/invalid-email') {
                alert("Định dạng email không hợp lệ!");
            } else {
                alert("Đăng ký thất bại: " + error.message);
            }
            console.log(error.code);
        });
}

form.addEventListener("submit", handleRegister);