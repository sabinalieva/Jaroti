const CART_KEY = "cart";

export const getCartLS = () => {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
};

export const addToCartLS = (product) => {
  const cart = getCartLS();
  const item = cart.find((i) => i.id === product.id);

  if (item) item.count = (item.count || 1) + 1;
  else cart.push({ ...product, count: 1 });

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

// ✅ həm + həm -
export const changeCountLS = (id, delta) => {
  const cart = getCartLS()
    .map((i) =>
      i.id === id ? { ...i, count: (i.count || 1) + delta } : i
    )
    .filter((i) => i.count > 0);

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const removeFromCartLS = (id) => {
  const cart = getCartLS().filter((i) => i.id !== id);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};