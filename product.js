
const products = {
    1: {
        name: "VINTAGE JACKET",
        price: "Rp 250.000",
        image: "assets/product-1.png",
        sizes: ["L"],
        condition: "GOOD"
    },

    2: {
        name: "VINTAGE PRODUCT 2",
        price: "Rp 200.000",
        image: "assets/product-2.png",
        sizes: ["M", "L"],
        condition: "GOOD"
    },

    3: {
        name: "VINTAGE SWEATSHIRT",
        price: "Rp 220.000",
        image: "assets/product-3.png",
        sizes: ["L", "XL"],
        condition: "GOOD"
    },

    4: {
        name: "VINTAGE PRODUCT 4",
        price: "Rp 180.000",
        image: "assets/product-4.png",
        sizes: ["M"],
        condition: "GOOD"
    }
};

// Ambil ID produk dari URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

let selectedSize = null;
if (product) {
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-image").alt = product.name;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = product.price;
    document.getElementById("product-condition").textContent =
        "CONDITION: " + product.condition;

    // Tampilkan pilihan ukuran
    const sizeOptions = document.getElementById("size-options");

    product.sizes.forEach(size => {
        const button = document.createElement("button");

        button.textContent = size;
        button.className = "size-option";
        button.type = "button";

        button.addEventListener("click", () => {
    document.querySelectorAll(".size-option").forEach(option => {
        option.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedSize = size;
});

        sizeOptions.appendChild(button);
    });
}
const addCartButton = document.querySelector(".add-cart");

addCartButton.addEventListener("click", () => {

    if (!selectedSize) {
        alert("PLEASE SELECT A SIZE FIRST!");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("stairwaysCart")) || [];

    const cartItem = {
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: 1
    };

    cart.push(cartItem);

    localStorage.setItem("stairwaysCart", JSON.stringify(cart));

    alert("PRODUCT ADDED TO CART!");

});