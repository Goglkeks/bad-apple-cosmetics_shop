let drawerEl = null;
let overlayEl = null;
let getReturnPath = () => '/';

export function initDrawer(getPath) {
  if (drawerEl) return;

  getReturnPath = getPath || (() => '/');

  overlayEl = document.createElement('div');
  overlayEl.className = 'drawer-overlay';
  overlayEl.addEventListener('click', handleCloseAndReturn);

  drawerEl = document.createElement('aside');
  drawerEl.className = 'drawer';
  drawerEl.innerHTML = `
    <div class="drawer__head">
      <h2 class="drawer__title" id="drawer-title"></h2>
      <button class="drawer__close" id="drawer-close" aria-label="Закрыть">✕</button>
    </div>
    <div class="drawer__body" id="drawer-body"></div>
  `;

  document.body.appendChild(overlayEl);
  document.body.appendChild(drawerEl);

  document.getElementById('drawer-close').addEventListener('click', handleCloseAndReturn);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isDrawerOpen()) handleCloseAndReturn();
  });
}

function handleCloseAndReturn() {
  closeDrawer();
  const target = getReturnPath();
  if (window.location.hash !== '#' + target && window.location.hash !== '#') {
    window.location.hash = '#' + target;
  }
}

export function openDrawer(title, html, initFn) {
  if (!drawerEl) initDrawer();

  document.getElementById('drawer-title').textContent = title || '';
  document.getElementById('drawer-body').innerHTML = html;

  overlayEl.classList.add('is-visible');
  drawerEl.classList.add('is-visible');
  document.body.classList.add('drawer-open');

  if (typeof initFn === 'function') {
    requestAnimationFrame(() => initFn());
  }
}

export function closeDrawer() {
  if (!drawerEl) return;
  overlayEl.classList.remove('is-visible');
  drawerEl.classList.remove('is-visible');
  document.body.classList.remove('drawer-open');
}

export function isDrawerOpen() {
  return drawerEl && drawerEl.classList.contains('is-visible');
}
