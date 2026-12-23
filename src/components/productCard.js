import { formatPrice, getProductById } from '../data/products.js';
import { store } from '../store.js';

export function renderProductCard(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <a href="#/product/${product.id}" class="product-card__image-wrap">
        <img src="${product.image}" alt="${product.name}" class="product-card__image" loading="lazy" />
      </a>

      <div class="product-card__body">
        <a href="#/product/${product.id}" class="product-card__name">${product.name}</a>
        <div class="product-card__footer">
          <span class="product-card__price">${formatPrice(product.price)}</span>
          <button
            class="product-card__add"
            data-add-to-cart="${product.id}"
            aria-label="Добавить в корзину"
            ${!product.inStock ? 'disabled' : ''}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function initProductCards() {
  if (window.__productCardsInit) return;
  window.__productCardsInit = true;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn || btn.disabled) return;
    e.preventDefault();
    const id = Number(btn.dataset.addToCart);
    const product = getProductById(id);
    if (product) store.addToCart(product, 1);
  });
}
