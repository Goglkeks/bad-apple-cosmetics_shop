import { products } from '../data/products.js';
import { renderProductCard } from '../components/productCard.js';

let query = '';

export function renderSearch({ query: initialQuery } = {}) {
  if (initialQuery) query = initialQuery;

  return `
    <section class="search-page container">
      <h1 class="search-page__title">Поиск</h1>
      <div class="search-page__form">
        <input type="search" id="search-input" class="search-page__input" placeholder="Что вы ищете?" value="${query}" />
        <button class="search-page__submit" id="search-submit" aria-label="Найти">→</button>
      </div>
      <div class="search-page__count" id="search-count"></div>
      <div class="search-page__grid" id="search-grid"></div>
    </section>
  `;
}

export function initSearch() {
  const input = document.getElementById('search-input');
  const grid = document.getElementById('search-grid');
  const countEl = document.getElementById('search-count');

  function apply() {
    const q = (input.value || '').trim().toLowerCase();

    if (!q) {
      countEl.textContent = 'Введите запрос';
      grid.innerHTML = `<div class="catalog-empty" style="grid-column:1/-1;">Начните вводить название, бренд или категорию</div>`;
      return;
    }

    const list = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    countEl.textContent = `Найдено товаров: ${list.length}`;
    grid.innerHTML = list.length
      ? list.map((p) => renderProductCard(p)).join('')
      : `<div class="catalog-empty" style="grid-column:1/-1;">Ничего не найдено</div>`;
  }

  input.addEventListener('input', apply);
  document.getElementById('search-submit').addEventListener('click', apply);

  apply();
  input.focus();
}
