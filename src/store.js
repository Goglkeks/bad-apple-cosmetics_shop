const LS_KEYS = {
  cart: 'ba_cart',
  orders: 'ba_orders',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

let cart = read(LS_KEYS.cart, []);
let orders = read(LS_KEYS.orders, []);

const listeners = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

export const store = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },

  getCart() {
    return cart;
  },

  getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  },

  getCartTotal() {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  },

  addToCart(product, qty = 1) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      const { id, name, brand, category, price, image } = product;
      cart.push({ id, name, brand, category, price, image, qty });
    }
    write(LS_KEYS.cart, cart);
    notify();
  },

  removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    write(LS_KEYS.cart, cart);
    notify();
  },

  updateQty(productId, qty) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    if (qty <= 0) {
      store.removeFromCart(productId);
      return;
    }
    item.qty = qty;
    write(LS_KEYS.cart, cart);
    notify();
  },

  clearCart() {
    cart = [];
    write(LS_KEYS.cart, cart);
    notify();
  },

  getOrders() {
    return orders;
  },

  createOrder(customer) {
    if (cart.length === 0) {
      throw new Error('Корзина пуста');
    }
    const order = {
      id: Date.now(),
      items: cart.map((item) => ({ ...item })),
      total: store.getCartTotal(),
      customer,
      createdAt: new Date().toISOString(),
      status: 'Новый',
    };
    orders.unshift(order);
    write(LS_KEYS.orders, orders);
    store.clearCart();
    return order;
  },
};
