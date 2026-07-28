export class Home {
  init() {
    const btn = document.querySelector('[data-i18n="bookConsultation"]');
    if (btn) {
      btn.addEventListener('click', () => window.location.href = '../features/login/Login.html');
    }
  }
}
