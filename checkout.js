
// Ambil data keranjang dari localStorage
const cart = JSON.parse(localStorage.getItem("stairwaysCart")) || [];

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

// Mengubah harga menjadi angka
function getPrice(price) {
    return Number(price.replace(/[^\d]/g, ""));
}

// Tampilkan pesanan
function displayCheckout() {

    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>YOUR ORDER IS EMPTY.</p>";
        checkoutTotal.innerHTML = "<h2>TOTAL: Rp 0</h2>";
        return;
    }

    let total = 0;

    cart.forEach(item => {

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
                <p>QUANTITY: ${item.quantity}</p>
            </div>
        `;

        checkoutItems.appendChild(productElement);

    });

    checkoutTotal.innerHTML = `
        <h2>TOTAL: Rp ${total.toLocaleString("id-ID")}</h2>
    `;
}

displayCheckout();

// PLACE ORDER

const placeOrderButton = document.getElementById("place-order");

placeOrderButton.addEventListener("click", function () {

    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();

    const cart = JSON.parse(localStorage.getItem("stairwaysCart")) || [];

    if (cart.length === 0) {
        alert("YOUR CART IS EMPTY!");
        return;
    }

    if (!customerName || !customerPhone || !customerAddress) {
        alert("PLEASE COMPLETE YOUR INFORMATION!");
        return;
    }

    const order = {
        customer: {
            name: customerName,
            phone: customerPhone,
            address: customerAddress
        },
        items: cart,
        date: new Date().toLocaleString("id-ID")
    };

    localStorage.setItem("stairwaysOrder", JSON.stringify(order));

// Kosongkan shopping bag setelah pesanan dibuat
localStorage.removeItem("stairwaysCart");

// Pindah ke halaman sukses
window.location.href = "success.html";

});
