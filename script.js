let cart = [];
let cartTotal = 0;

function addToCart(name, price) {
  cart.push({ name, price });
  cartTotal += price;
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cart-count").textContent = cart.length;
  let cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price}₸ `;
    let btn = document.createElement("button");
    btn.textContent = "Удалить";
    btn.onclick = () => removeFromCart(index);
    li.appendChild(btn);
    cartItems.appendChild(li);
  });

  document.getElementById("cart-total").textContent = cartTotal;

  let checkoutDiv = document.getElementById("checkout-btn");
  checkoutDiv.innerHTML = "";
  if (cart.length > 0) {
    let btn = document.createElement("button");
    btn.textContent = "Оформить заказ";
    btn.onclick = checkout;
    checkoutDiv.appendChild(btn);
  }
}

function removeFromCart(index) {
  cartTotal -= cart[index].price;
  cart.splice(index, 1);
  updateCartUI();
}

document.getElementById("cart-btn").onclick = () => {
  document.getElementById("cart-modal").style.display = "flex";
};

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
  alert("Спасибо за заказ!");
  cart = [];
  cartTotal = 0;
  updateCartUI();
  closeCart();
}
