import { store } from '../store.js';

export function renderHeader() {
  const header = document.createElement('header');
  header.className = 'header';

  header.innerHTML = `
    <div class="header__inner">
      <a href="#/" class="header__logo">
        <img src="/logo.png" alt="bad apple cosmetics" class="header__logo-img" />
        <span class="header__logo-text">
          bad apple
          <small>cosmetics</small>
        </span>
      </a>

      <nav class="header__nav">
        <a href="#/catalog">Каталог</a>
        <a href="#/about">О бренде</a>
        <a href="#/delivery">Доставка</a>
        <a href="#/contacts">Контакты</a>
      </nav>

      <div class="header__actions">
        <a href="#/search" class="header__icon" aria-label="Поиск">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="7"/>
            <path d="m20 20-3.5-3.5"/>
          </svg>
        </a>
        <a href="#/orders" class="header__icon" aria-label="Заказы">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2 4 6v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6l-2-4z"/>
            <path d="M4 6h16"/>
          </svg>
        </a>
        <a href="#/cart" class="header__icon header__cart" aria-label="Корзина">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
            <path d="M3 6h18"/>
            <path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span class="header__cart-count" data-cart-count>0</span>
        </a>
      </div>
    </div>
  `;

  const countEl = header.querySelector('[data-cart-count]');

  function updateCount() {
    const count = store.getCartCount();
    countEl.textContent = count;
    countEl.style.display = count > 0 ? 'flex' : 'none';
  }

  updateCount();
  store.subscribe(updateCount);

  return header;
}
