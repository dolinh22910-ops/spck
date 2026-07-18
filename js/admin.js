//Tải Trang
function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Không thể tải trang");
      }
      return response.text();
    })
    .then((html) => {
      document.getElementById("text-content").innerHTML = html;
    })
    .catch((error) => {
      document.getElementById("text-content").innerHTML = `
        <h2>Lỗi tải trang</h2>
        <p>${error.message}</p>
      `;
      console.error(error);
    });
}

function goToType(type) {
  switch (type) {
    case "board":
      loadPage("board");
      break;
    case "product":
      loadPage("product");
      break;
    case "shop":
      loadPage("shop");
      break;
    case "user":
      loadPage("user");
      break;
    default:
      title.innerText = "Không tìm thấy";
      document.getElementById("content").innerHTML =
        "<h2>Trang không tồn tại</h2>";
  }
}
window.onload = function () {
  goToType("board");
};

// Thanh Menu Dọc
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

