import './style.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/drawer.css';
import './styles/catalog.css';
import './styles/product.css';
import './styles/cart.css';

import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { initDrawer, openDrawer, closeDrawer } from './components/drawer.js';
import { initProductCards } from './components/productCard.js';

import { renderHome } from './pages/home.js';
import { renderCatalog, initCatalog } from './pages/catalog.js';
import { renderProduct, initProduct } from './pages/product.js';
import { renderCart, initCart } from './pages/cart.js';
import { renderCheckout, initCheckout } from './pages/checkout.js';
import { renderOrders, initOrders } from './pages/orders.js';
import { renderSearch, initSearch } from './pages/search.js';

const app = document.querySelector('#app');
app.innerHTML = '';

const header = renderHeader();
const main = document.createElement('main');
const footer = renderFooter();

app.appendChild(header);
app.appendChild(main);
app.appendChild(footer);

let lastMainPath = '/';

initDrawer(() => lastMainPath);
initProductCards();

const STATIC_PAGES = {
  '/about': { title: 'О бренде', text: 'Информация о бренде скоро появится.' },
  '/delivery': { title: 'Доставка', text: 'Условия доставки.' },
  '/contacts': { title: 'Контакты', text: 'Наши контакты.' },
};

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, queryString] = raw.split('?');
  const query = {};
  if (queryString) {
    queryString.split('&').forEach((pair) => {
      const [k, v] = pair.split('=');
      if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
  }
  return { path: path || '/', query };
}

function handleRoute() {
  const { path, query } = parseHash();

  if (path === '/' || path === '') {
    closeDrawer();
    lastMainPath = '/';
    main.innerHTML = renderHome();
    return;
  }

  if (path === '/search') {
    closeDrawer();
    lastMainPath = '/search';
    main.innerHTML = renderSearch({ query: query.q });
    initSearch();
    return;
  }

  if (path === '/catalog') {
    closeDrawer();
    lastMainPath = '/catalog';
    main.innerHTML = renderCatalog();
    initCatalog();
    return;
  }

  const staticPage = STATIC_PAGES[path];
  if (staticPage) {
    closeDrawer();
    lastMainPath = path;
    main.innerHTML = `<div class="container" style="padding:60px 0;"><h1 style="font-weight:300;font-size:36px;">${staticPage.title}</h1><p style="color:var(--color-muted);margin-top:16px;">${staticPage.text}</p></div>`;
    return;
  }

  if (path.startsWith('/product/')) {
    const id = path.split('/')[2];
    openDrawer('Товар', renderProduct({ params: { id } }), () => initProduct({ params: { id } }));
  } else if (path === '/cart') {
    openDrawer('Корзина', renderCart(), initCart);
  } else if (path === '/checkout') {
    openDrawer('Оформление', renderCheckout(), initCheckout);
  } else if (path === '/orders') {
    openDrawer('Мои заказы', renderOrders(), initOrders);
  } else {
    openDrawer('404', '<p>Страница не найдена</p>');
  }
}

window.addEventListener('hashchange', handleRoute);
handleRoute();
