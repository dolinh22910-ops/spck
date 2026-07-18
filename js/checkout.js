//Hiện Sách
const buyNow = JSON.parse(
    localStorage.getItem("buyNow")
);
const cartItems = JSON.parse(
    localStorage.getItem("checkoutItems")
);
const product = document.getElementById("product");

let items = [];
if (buyNow) {
    items = [buyNow];
} else if (cartItems) {
    items = cartItems;
}

let total = 0;
items.forEach(book => {
    total += book.price * book.quantity;
    product.innerHTML += `
        <div class="checkout-item">
            <img src="${book.image}" width="120">
            <h2>${book.title}</h2>
            <p>
                Giá:
                ${book.price.toLocaleString()} VNĐ
            </p>
            <p>
                Số lượng:
                ${book.quantity}
            </p>
            <hr>
        </div>
    `;
});

product.innerHTML += `
    <h2>
        Tổng tiền:
        ${total.toLocaleString()} VNĐ
    </h2>
`;

document
    .getElementById("checkoutForm")
    .addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Đặt hàng thành công!");
        localStorage.removeItem("buyNow");
        localStorage.removeItem("checkoutItems");
        localStorage.removeItem("cart");
        window.location.href = "book.html";
    });