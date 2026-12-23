import { products } from '../data/products.js';
import { renderProductCard } from '../components/productCard.js';

export function renderHome() {
  const featured = products.slice(0, 5);

  return `
    <section class="page-home">
      <div class="container">

        <div class="hero">
          <div class="hero__eyebrow">Beauty with a twist.</div>
          <h1 class="hero__title">bad apple</h1>
          <p class="hero__subtitle">Красота с характером.</p>
          <a href="#/catalog" class="hero__cta">
            Перейти к покупкам
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </a>
        </div>

        <div class="benefits">
          <div class="benefit">
            <svg class="benefit__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <path d="M6 3h12l4 6-10 12L2 9z"/>
              <path d="M2 9h20M12 21 8 9l4-6 4 6-4 12"/>
            </svg>
            <div class="benefit__text">Премиальное<br/>качество</div>
          </div>
          <div class="benefit">
            <svg class="benefit__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <rect x="1" y="6" width="14" height="10" rx="1"/>
              <path d="M15 9h4l3 3v4h-7z"/>
              <circle cx="5.5" cy="18" r="2"/>
              <circle cx="18.5" cy="18" r="2"/>
            </svg>
            <div class="benefit__text">Быстрая доставка<br/>по всей России</div>
          </div>
          <div class="benefit">
            <svg class="benefit__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>
            </svg>
            <div class="benefit__text">Индивидуальный<br/>подход</div>
          </div>
          <div class="benefit">
            <svg class="benefit__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <polygon points="12 2 15 9 22 9 16 14 18 21 12 17 6 21 8 14 2 9 9 9"/>
            </svg>
            <div class="benefit__text">Бьюти-сообщество<br/>Bad Apple</div>
          </div>
        </div>

        <div class="catalog-preview">
          <div class="catalog-preview__head">
            <h2 class="catalog-preview__title">Каталог</h2>
            <a href="#/catalog" class="catalog-preview__all">
              Смотреть все
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M9 6l6 6-6 6"/>
              </svg>
            </a>
          </div>
          <div class="catalog-preview__grid">
            ${featured.map((p) => renderProductCard(p)).join('')}
          </div>
        </div>

        <div class="subscribe">
          <h2 class="subscribe__title">Подпишитесь<br/>на новости и акции</h2>
          <form class="subscribe__form" id="subscribe-form">
            <input type="email" class="subscribe__input" placeholder="Ваш e-mail" required />
            <button type="submit" class="subscribe__submit" aria-label="Подписаться">→</button>
          </form>
        </div>

      </div>
    </section>
  `;
}
