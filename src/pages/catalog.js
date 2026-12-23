import { products, CATEGORIES } from '../data/products.js';
import { renderProductCard } from '../components/productCard.js';

let state = { category: 'Все' };

export function renderCatalog() {
  return `
    <section class="catalog-page container">
      <div class="catalog-page__head">
        <h1 class="catalog-page__title">Каталог</h1>
      </div>

      <div class="catalog-page__filters" id="catalog-filters">
        <button class="catalog-page__filter ${state.category === 'Все' ? 'is-active' : ''}" data-category="Все">Все</button>
        ${CATEGORIES.map(
          (c) =>
            `<button class="catalog-page__filter ${state.category === c ? 'is-active' : ''}" data-category="${c}">${c}</button>`
        ).join('')}
      </div>

      <div class="catalog-page__count" id="catalog-count"></div>
      <div class="catalog-page__grid" id="catalog-grid"></div>
    </section>
  `;
}

export function initCatalog() {
  const grid = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const filtersEl = document.getElementById('catalog-filters');

  function applyFilters() {
    let list = products;
    if (state.category !== 'Все') {
      list = list.filter((p) => p.category === state.category);
    }

    countEl.textContent = `Найдено товаров: ${list.length}`;
    grid.innerHTML = list.length
      ? list.map((p) => renderProductCard(p)).join('')
      : `<div class="catalog-empty" style="grid-column:1/-1;">Ничего не найдено</div>`;
  }

  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    filtersEl.querySelectorAll('.catalog-page__filter').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    applyFilters();
  });

  applyFilters();
}
