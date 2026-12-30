"use strict";
const dishes = [...document.querySelectorAll(".dish")];
const products = new Map(dishes.map(el => [el.dataset.id, {name: el.dataset.name, price: Number(el.dataset.price)}]));
const cart = new Map();
const filters = [...document.querySelectorAll("[data-filter]")];
const items = document.getElementById("cart-items");
const empty = document.getElementById("empty");
const subtotal = document.getElementById("subtotal");
const review = document.getElementById("review");
const clearButton = document.getElementById("clear");
const panel = document.getElementById("review-panel");
const status = document.getElementById("cart-status");
const format = cents => "$" + (cents / 100).toFixed(2);
const count = () => [...cart.values()].reduce((sum, qty) => sum + qty, 0);
const total = () => [...cart.entries()].reduce((sum, [id, qty]) => sum + products.get(id).price * qty, 0);
function announce(message) { status.textContent = message; }
function render(preferredFocus = null) {
  items.replaceChildren();
  for (const [id, qty] of cart) {
    const product = products.get(id);
    const row = document.createElement("li");
    const label = document.createElement("div");
    const title = document.createElement("strong"); title.textContent = product.name;
    const price = document.createElement("span"); price.textContent = format(product.price * qty);
    label.append(title, price);
    const controls = document.createElement("div"); controls.className = "quantity";
    const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−";
    minus.dataset.control = id + "-minus"; minus.setAttribute("aria-label", "Remove one " + product.name);
    minus.addEventListener("click", () => change(id, -1, minus.dataset.control));
    const quantity = document.createElement("span"); quantity.textContent = String(qty); quantity.setAttribute("aria-label", qty + " in cart");
    const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+";
    plus.dataset.control = id + "-plus"; plus.setAttribute("aria-label", "Add one " + product.name);
    plus.addEventListener("click", () => change(id, 1, plus.dataset.control));
    controls.append(minus, quantity, plus); row.append(label, controls); items.append(row);
  }
  empty.hidden = cart.size > 0;
  subtotal.textContent = format(total());
  document.getElementById("cart-jump").textContent = "View cart (" + count() + ") ↓";
  review.disabled = clearButton.disabled = cart.size === 0;
  panel.hidden = true;
  if (preferredFocus) {
    const target = [...items.querySelectorAll("button")].find(button => button.dataset.control === preferredFocus);
    if (target) target.focus();
    else {
      const source = dishes.find(dish => preferredFocus.startsWith(dish.dataset.id + "-"));
      if (source && !source.hidden) source.querySelector(".add").focus();
      else document.getElementById("cart-jump").focus();
    }
  }
}
function change(id, delta, focus = null) {
  const next = Math.max(0, (cart.get(id) || 0) + delta);
  if (next === 0) cart.delete(id); else cart.set(id, next);
  render(focus); announce(products.get(id).name + ": " + next + " in cart. Subtotal " + format(total()));
}
for (const el of dishes) el.querySelector(".add").addEventListener("click", () => change(el.dataset.id, 1));
for (const button of filters) button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  for (const option of filters) option.setAttribute("aria-pressed", String(option === button));
  for (const dish of dishes) dish.hidden = filter !== "all" && dish.dataset.category !== filter;
  document.getElementById("filter-status").textContent = dishes.filter(dish => !dish.hidden).length + " items shown.";
});
clearButton.addEventListener("click", () => { cart.clear(); render(); dishes.find(dish => !dish.hidden).querySelector(".add").focus(); announce("Cart cleared."); });
review.addEventListener("click", () => {
  document.getElementById("review-message").textContent = count() + (count() === 1 ? " item" : " items") + ", " + format(total()) + " sample subtotal.";
  panel.hidden = false; panel.focus(); announce("Sample order review opened.");
});
document.getElementById("close-review").addEventListener("click", () => { panel.hidden = true; review.focus(); });
render();
