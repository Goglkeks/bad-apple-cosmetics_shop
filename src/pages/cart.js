import { store } from '../store.js';
import { formatPrice } from '../data/products.js';

export function renderCart() {
  const cart = store.getCart();

  if (cart.length === 0) {
    return `
      <div class="cart-empty">
        <p>Корзина пуста</p>
        <a href="#/catalog" class="btn-link" data-close-drawer>Перейти в каталог</a>
      </div>
    `;
  }

  return `
    <div class="cart">
      <div class="cart__items" id="cart-items">
        ${cart.map((item) => renderCartItem(item)).join('')}
      </div>

      <div class="cart__summary">
        <div class="cart__total-row">
          <span>Итого</span>
          <span class="cart__total" id="cart-total">${formatPrice(store.getCartTotal())}</span>
        </div>
        <a href="#/checkout" class="cart__checkout">Оформить заказ</a>
      </div>
    </div>
  `;
}

function renderCartItem(item) {
  return `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item__image-wrap">
        <img src="${item.image}" alt="${item.name}" class="cart-item__image" />
      </div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">${formatPrice(item.price)}</div>
        <div class="cart-item__controls">
          <div class="cart-item__qty">
            <button data-cart-minus="${item.id}">−</button>
            <span>${item.qty}</span>
            <button data-cart-plus="${item.id}">+</button>
          </div>
          <button class="cart-item__remove" data-cart-remove="${item.id}">✕</button>
        </div>
      </div>
    </div>
  `;
}

export function initCart() {
  const itemsEl = document.getElementById('cart-items');
  if (!itemsEl) return;

  itemsEl.addEventListener('click', (e) => {
    const minus = e.target.closest('[data-cart-minus]');
    const plus = e.target.closest('[data-cart-plus]');
    const remove = e.target.closest('[data-cart-remove]');

    if (minus) {
      const id = Number(minus.dataset.cartMinus);
      const item = store.getCart().find((i) => i.id === id);
      if (item) store.updateQty(id, item.qty - 1);
      rerenderCart();
    }
    if (plus) {
      const id = Number(plus.dataset.cartPlus);
      const item = store.getCart().find((i) => i.id === id);
      if (item) store.updateQty(id, item.qty + 1);
      rerenderCart();
    }
    if (remove) {
      const id = Number(remove.dataset.cartRemove);
      store.removeFromCart(id);
      rerenderCart();
    }
  });
}

function rerenderCart() {
  import('../components/drawer.js').then(({ openDrawer }) => {
    const html = renderCart();
    openDrawer('Корзина', html, initCart);
  });
}
