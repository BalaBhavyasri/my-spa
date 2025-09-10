// Cart array to store added items
let cart = [];

// Function to add product to cart
function addToCart(name, price) {
  cart.push({ name, price });
  renderCart();
}

// Function to render the cart
function renderCart() {
  const cartSection = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("cart-total");

  // Clear cart display
  cartSection.innerHTML = "";

  if (cart.length === 0) {
    cartSection.innerHTML = "<p>No items in cart.</p>";
    totalPriceEl.textContent = "$0";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <span>${item.name} - $${item.price}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartSection.appendChild(div);
  });

  totalPriceEl.textContent = "$" + total;
}

// Function to remove an item from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}
