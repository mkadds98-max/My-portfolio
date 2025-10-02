// Initialize empty cart
let cart = [];

// Select all "Order Now" buttons
const buttons = document.querySelectorAll(".menu-item button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const itemName = button.parentElement.querySelector("h3").innerText;
        const itemPriceText = button.parentElement.querySelector("p").innerText;
        const itemPrice = parseFloat(itemPriceText.replace("Price: $", ""));

        // Add item to cart
        cart.push({ name: itemName, price: itemPrice });

        // Show cart summary
        let total = cart.reduce((sum, item) => sum + item.price, 0);
        let itemsList = cart.map(item => `${item.name} - $${item.price.toFixed(2)}`).join("\n");

        alert(`Added to cart:\n${itemName} - $${itemPrice.toFixed(2)}\n\nCurrent Cart:\n${itemsList}\n\nTotal: $${total.toFixed(2)}`);
    });
});
