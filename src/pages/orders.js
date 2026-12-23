import { store } from '../store.js';
import { formatPrice } from '../data/products.js';

export function renderOrders() {
  const orders = store.getOrders();

  if (orders.length === 0) {
    return `<p style="color:var(--color-muted); text-align:center; padding: 40px 0;">Заказов пока нет</p>`;
  }

  return `
    <div class="orders">
      ${orders
        .map(
          (o) => `
          <div class="order">
            <div class="order__head">
              <span class="order__id">Заказ #${o.id}</span>
              <span class="order__status">${o.status}</span>
            </div>
            <div class="order__date">${new Date(o.createdAt).toLocaleString('ru-RU')}</div>
            <div class="order__items">
              ${o.items.map((i) => `<div>${i.name} × ${i.qty} — ${formatPrice(i.price * i.qty)}</div>`).join('')}
            </div>
            <div class="order__total">Итого: <b>${formatPrice(o.total)}</b></div>
          </div>`
        )
        .join('')}
    </div>
  `;
}

export function initOrders() {
  // Не требуется — всё статично
}
