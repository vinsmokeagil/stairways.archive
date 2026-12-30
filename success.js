
const order = JSON.parse(localStorage.getItem("stairwaysOrder"));

const orderDetails = document.getElementById("order-details");

if (!order) {

    orderDetails.innerHTML = "<p>NO ORDER INFORMATION FOUND.</p>";

} else {

    let total = 0;

    let productList = "";

    order.items.forEach(item => {

        const price = Number(item.price.replace(/[^\d]/g, ""));

        total += price * item.quantity;

        productList += `
            <div class="order-product">
                <p>${item.name}</p>
                <p>SIZE: ${item.size}</p>
                <p>QUANTITY: ${item.quantity}</p>
                <p>${item.price}</p>
            </div>
        `;

    });

    orderDetails.innerHTML = `
        <div class="order-customer">
            <h2>CUSTOMER INFORMATION</h2>
            <p>NAME: ${order.customer.name}</p>
            <p>WHATSAPP: ${order.customer.phone}</p>
            <p>ADDRESS: ${order.customer.address}</p>
            <p>DATE: ${order.date}</p>
        </div>

        <div class="order-products">
            <h2>ORDER SUMMARY</h2>
            ${productList}
            <h3>TOTAL: Rp ${total.toLocaleString("id-ID")}</h3>
        </div>
    `;

}
