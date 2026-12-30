
let cart = JSON.parse(localStorage.getItem("stairwaysCart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// Mengubah harga menjadi angka
function getPrice(price) {
    return Number(price.replace(/[^\d]/g, ""));
}

// Menyimpan keranjang
function saveCart() {
    localStorage.setItem("stairwaysCart", JSON.stringify(cart));
}

// Menampilkan keranjang
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>YOUR CART IS EMPTY.</p>";
        cartTotal.innerHTML = "<h2>TOTAL: Rp 0</h2>";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        const price = getPrice(item.price);
        total += price * item.quantity;

        const productElement = document.createElement("div");

        productElement.className = "cart-item";

        productElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">
                <h2>${item.name}</h2>
                <p>${item.price}</p>
                <p>SIZE: ${item.size}</p>

                <div class="quantity-control">
                    <button class="decrease">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase">+</button>
                </div>

                <button class="remove-item">REMOVE</button>
            </div>
        `;

        // Tombol tambah jumlah
        productElement.querySelector(".increase").addEventListener("click", () => {
            cart[index].quantity++;
            saveCart();
            displayCart();
        });

        // Tombol kurangi jumlah
        productElement.querySelector(".decrease").addEventListener("click", () => {

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
                saveCart();
                displayCart();
            }

        });

        // Tombol hapus produk
        productElement.querySelector(".remove-item").addEventListener("click", () => {
            cart.splice(index, 1);
            saveCart();
            displayCart();
        });

        cartItems.appendChild(productElement);

    });

    // Menampilkan total harga
    cartTotal.innerHTML = `
        <h2>TOTAL: Rp ${total.toLocaleString("id-ID")}</h2>
    `;
}

// Jalankan fungsi
displayCart();
document.addEventListener("DOMContentLoaded", function () {

    const checkoutButton = document.getElementById("checkout-button");

    if (!checkoutButton) {
        console.log("CHECKOUT BUTTON NOT FOUND");
        return;
    }

    checkoutButton.addEventListener("click", function () {

        const currentCart = JSON.parse(
            localStorage.getItem("stairwaysCart")
        ) || [];

        if (currentCart.length === 0) {
            alert("YOUR CART IS EMPTY!");
            return;
        }

        window.location.assign("./checkout.html");

    });

});
