//Hiện Sách
const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");
let currentBook = null;

fetch("book.json")
    .then(response => response.json())
    .then(data => {
        currentBook = data.find(
            book => book.id == id
        );
        if (!currentBook) {
            document.getElementById("bookDetail").innerHTML =
                "<h2>Không tìm thấy sách!</h2>";
            return;
        }
        document.getElementById("bookDetail").innerHTML = `
            <div class="book-detail">
                <img src="${currentBook.image}">
                <div class="book-info">
                    <h1>${currentBook.title}</h1>
                    <p>
                        <strong>Thể loại:</strong>
                        ${currentBook.type}
                    </p>
                    <p>
                        <strong>Môn học:</strong>
                        ${currentBook.subject}
                    </p>
                    <p class="price">
                        ${currentBook.price.toLocaleString()} VNĐ
                    </p>
                    <div class="button-group">
                        <button
                            class="cart-btn"
                            onclick="addToCart()"
                        >
                            🛒 Thêm vào giỏ hàng
                        </button>
                        <button
                            class="buy-btn"
                            onclick="buyNow()"
                        >
                            ⚡ Mua ngay
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

//Giỏ Hàng
function addToCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exist = cart.find(
        item => item.id === currentBook.id
    );
    if (exist) {
        exist.quantity += 1;
    } else {
        cart.push({
            ...currentBook,
            quantity: 1
        });
    }
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    alert("Đã thêm vào giỏ hàng!");
}

//Mua Ngay
function buyNow() {
    localStorage.setItem(
        "buyNow",
        JSON.stringify({
            ...currentBook,
            quantity: 1
        })
    );
    window.location.href = "checkout.html";
}