import { store } from '../store.js';
import { formatPrice } from '../data/products.js';

export function renderCheckout() {
  const total = store.getCartTotal();
  const count = store.getCartCount();

  return `
    <form class="checkout" id="checkout-form">
      <div class="checkout__summary">
        <span>Товаров: ${count}</span>
        <span>Сумма: <b>${formatPrice(total)}</b></span>
      </div>

      <label class="checkout__field">
        <span>Имя *</span>
        <input type="text" name="name" required placeholder="Иван Иванов" />
      </label>
      <label class="checkout__field">
        <span>Телефон *</span>
        <input type="tel" name="phone" required placeholder="+7 900 000-00-00" />
      </label>
      <label class="checkout__field">
        <span>Адрес доставки *</span>
        <textarea name="address" required rows="2" placeholder="Город, улица, дом, квартира"></textarea>
      </label>

      <button type="submit" class="checkout__submit">Оформить заказ</button>
    </form>
  `;
}

export function initCheckout() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const customer = {
      name: data.get('name').trim(),
      phone: data.get('phone').trim(),
      address: data.get('address').trim(),
    };

    if (!customer.name || !customer.phone || !customer.address) return;

    store.createOrder(customer);

    window.location.hash = '#/orders';
  });
}
