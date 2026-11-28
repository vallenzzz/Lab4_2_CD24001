const cart = [];
let total = 0;

function addItem(itemName, price) {
    const itemPrice = Number(price);
    cart.push({ itemName, price: itemPrice });

    const listItem = document.createElement("li");
    listItem.textContent = `${itemName} — RM ${itemPrice.toFixed(2)}`;
    document.getElementById("cart-items").appendChild(listItem);

    total += itemPrice;
    document.getElementById("total").textContent = total.toFixed(2);
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert(`Order confirmed. Total: RM ${total.toFixed(2)}`);

    cart.length = 0;
    document.getElementById("cart-items").innerHTML = "";
    total = 0;
    document.getElementById("total").textContent = total.toFixed(2);
}                 