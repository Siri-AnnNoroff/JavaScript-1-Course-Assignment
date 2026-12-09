"use strict";

let cart = [];
const cartBadge = document.querySelector(".cart-badge");

//add to cart

function addToCart(jacket) {
  const alreadyInCart = cart.find((item) => item.id === jacket.id);
  if (alreadyInCart) {
    alreadyInCart.quantity += 1;
  } else {
    cart.push({ ...jacket, quantity: 1 });
  }
  saveCart();
  updateCartBadge();
}

//save cart

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

//load saved cart

function loadCart() {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
  updateCartBadge();
}

loadCart();

// cart counter

function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;
}

//clear cart
const clearCartBtn = document.querySelector(".clear-cart");

clearCartBtn.addEventListener("click", () => {
  cartBadge.textContent = 0;
  localStorage.removeItem("cart");
  cart = [];
  checkoutSection.innerHTML = "";
  checkoutSection.textContent = "Your cart is empty";
  checkoutSection.classList.add("empty-cart");

  if (totalSection) {
    displayCost();
  }

  showToast("Your cart was cleared!", "success");
});

// remove from cart

function removeFromCart(jacket) {
  checkoutSection.innerHTML = "";
  const jacketInCart = cart.find((item) => item.id === jacket.id);
  if (jacketInCart) {
    jacketInCart.quantity -= 1;
    cart = cart.filter((jacket) => jacket.quantity > 0);
  }
  saveCart();
  updateCartBadge();
  displayCheckout();
  displayCost();
}

//Toast

/**
@param {string} message
@param {string} type
 */

function showToast(message, type = "success") {
  const toastContainer = document.querySelector(".toast-container");
  const toastElement = document.createElement("div");
  toastElement.classList.add("toast", type);
  toastElement.textContent = message;
  toastContainer.appendChild(toastElement);
  setTimeout(() => {
    toastElement.remove();
  }, 5000);
}
