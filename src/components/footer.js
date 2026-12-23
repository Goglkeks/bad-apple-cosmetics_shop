export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';

  footer.innerHTML = `
    <div class="footer__inner">
      <div class="footer__brand">
        <span class="footer__logo-mark"><img src="/logo.png" alt="bad apple cosmetics" class="footer__logo-img" /></span>
        <span class="footer__logo-text">
          bad apple
          <small>cosmetics</small>
        </span>
      </div>


      <div class="footer__socials">
        <a href="#" aria-label="Telegram">✈</a>
        <a href="#" aria-label="VK">VK</a>
        <a href="#" aria-label="Instagram">◎</a>
      </div>

      <div class="footer__copy">© 2077 Bad Apple. Все права не защищены.</div>
    </div>
  `;

  return footer;
}
