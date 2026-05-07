let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCount() {
    let count = document.getElementById("count");
    if (count) count.innerText = cart.length;
}
updateCount();

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCount();
    alert(name + " added successfully!");
}

function displayCart() {
    let div = document.getElementById("cartItems");
    let total = 0;

    if (!div) return;

    div.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;

        div.innerHTML += `
        <p>${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">Remove</button></p>`;
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCount();
}

function checkout() {
    alert("Order placed!");
    localStorage.removeItem("cart");
    location.reload();
}