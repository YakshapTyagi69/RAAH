export class SOSButton {
  init() {
    const button = document.getElementById('sosButton');
    const modal = document.getElementById('sosModal');
    const close = document.getElementById('closeModal');

    if (!button || !modal || !close) return;

    let holdTimer;
    button.addEventListener('mousedown', () => {
      button.classList.add('progressing');
      holdTimer = window.setTimeout(() => {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      }, 3000);
    });

    ['mouseup', 'mouseleave', 'touchend'].forEach((event) => {
      button.addEventListener(event, () => {
        button.classList.remove('progressing');
        clearTimeout(holdTimer);
      });
    });

    close.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });
  }
}
