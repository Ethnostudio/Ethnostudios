const KEY = "ethno_cart";

export function getCart() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cart-updated"));
}

export function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((c) => c.slug === item.slug && c.size === item.size);
  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push(item);
  }
  saveCart(cart);
}

export function updateQty(slug, size, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter((c) => !(c.slug === slug && c.size === size));
  } else {
    const item = cart.find((c) => c.slug === slug && c.size === size);
    if (item) item.qty = qty;
  }
  saveCart(cart);
}

export function clearCart() {
  saveCart([]);
}
