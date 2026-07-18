//Hiện Giỏ
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cartContainer");
const totalElement = document.getElementById("total");
let total = 0;

function renderCart() {
    cartContainer.innerHTML = "";
    total = 0;
    cart.forEach((book, index) => {
        total += book.price * book.quantity;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <img src="${book.image}">
                <div>
                    <h3>${book.title}</h3>
                    <p>
                        Giá:
                        ${book.price.toLocaleString()} VNĐ
                    </p>
                    <p>
                        Số lượng:
                        ${book.quantity}
                    </p>
                    <button onclick="removeItem(${index})">
                        Xóa
                    </button>
                    <button onclick="buyItem(${index})">
                        Mua
                    </button>
                </div>
            </div>
        `;
    });
    totalElement.textContent = total.toLocaleString();
}

//Xoá Sách
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    renderCart();
}

//Thanh Toán
function checkout() {
    localStorage.removeItem("buyNow");
    localStorage.setItem(
        "checkoutItems",
        JSON.stringify(cart)
    );
    window.location.href = "checkout.html";
}

//Mua
function buyItem(index) {
    const selectedBook = cart[index];
    localStorage.removeItem("checkoutItems");
    localStorage.setItem(
        "buyNow",
        JSON.stringify(selectedBook)
    );
    window.location.href = "checkout.html";
}
renderCart();