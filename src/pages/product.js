import { getProductById, formatPrice } from '../data/products.js';
import { store } from '../store.js';

export function renderProduct({ params }) {
  const product = getProductById(params.id);
  if (!product) return `<p>Товар не найден</p>`;

  return `
    <div class="product-page">
      <div class="product-page__image-wrap">
        <img src="${product.image}" alt="${product.name}" class="product-page__image" />
      </div>
      <div class="product-page__brand">${product.brand}</div>
      <h1 class="product-page__name">${product.name}</h1>
      <div class="product-page__rating">★ ${product.rating}</div>
      <p class="product-page__desc">${product.description}</p>
      <div class="product-page__price-row">
        <span class="product-page__price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="product-page__old-price">${formatPrice(product.oldPrice)}</span>` : ''}
      </div>
      <div class="product-page__actions">
        <div class="product-page__qty">
          <button type="button" data-qty-minus>−</button>
          <input type="number" id="product-qty" value="1" min="1" max="99" />
          <button type="button" data-qty-plus>+</button>
        </div>
        <button class="product-page__add" id="product-add" ${!product.inStock ? 'disabled' : ''}>
          ${product.inStock ? 'В корзину' : 'Нет в наличии'}
        </button>
      </div>
    </div>
  `;
}

export function initProduct({ params }) {
  const product = getProductById(params.id);
  if (!product) return;

  const qtyInput = document.getElementById('product-qty');
  const addBtn = document.getElementById('product-add');

  document.querySelector('[data-qty-minus]')?.addEventListener('click', () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
  });
  document.querySelector('[data-qty-plus]')?.addEventListener('click', () => {
    qtyInput.value = Math.min(99, Number(qtyInput.value) + 1);
  });

  addBtn?.addEventListener('click', () => {
    const qty = Math.max(1, Number(qtyInput.value) || 1);
    store.addToCart(product, qty);
    addBtn.textContent = 'Добавлено ✓';
    addBtn.disabled = true;
    setTimeout(() => {
      addBtn.textContent = 'В корзину';
      addBtn.disabled = false;
    }, 1200);
  });
}
