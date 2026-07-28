export class Login {
  init() {
    const form = document.getElementById('authForm');
    const submitButton = document.getElementById('submitAuth');
    const confirmPassword = document.getElementById('confirmPassword');
    const message = document.getElementById('authMessage');
    const tabs = Array.from(document.querySelectorAll('.tab'));
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    let mode = 'login';

    const setMode = (nextMode) => {
      mode = nextMode;
      tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.mode === nextMode));
      confirmPassword.classList.toggle('hidden', nextMode === 'login');
      submitButton.textContent = nextMode === 'login' ? 'Login' : 'Create account';
      message.textContent = nextMode === 'login'
        ? 'Use your email and password to continue.'
        : 'Create a secure account to unlock appointments and reports.';
      message.classList.remove('success', 'error');
    };

    tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));

    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;
      const confirm = confirmPassword.value;

      if (!email || !password) {
        message.textContent = 'Please enter your email and password.';
        message.classList.add('error');
        return;
      }

      if (password.length < 6) {
        message.textContent = 'Password should be at least 6 characters.';
        message.classList.add('error');
        return;
      }

      const users = JSON.parse(localStorage.getItem('raah-users') || '[]');

      if (mode === 'signup') {
        if (password !== confirm) {
          message.textContent = 'Passwords do not match.';
          message.classList.add('error');
          return;
        }

        if (users.some((user) => user.email === email)) {
          message.textContent = 'This email already has an account.';
          message.classList.add('error');
          return;
        }

        users.push({ email, password, createdAt: new Date().toISOString() });
        localStorage.setItem('raah-users', JSON.stringify(users));
        localStorage.setItem('raah-current-user', JSON.stringify({ email }));
        message.textContent = 'Account created successfully. Opening the dashboard.';
        message.classList.add('success');
        window.location.href = '../dashboard/Dashboard.html';
        return;
      }

      const existing = users.find((user) => user.email === email);
      if (!existing || existing.password !== password) {
        message.textContent = 'Email or password is incorrect.';
        message.classList.add('error');
        return;
      }

      localStorage.setItem('raah-current-user', JSON.stringify({ email }));
      message.textContent = 'Signed in successfully. Opening the dashboard.';
      message.classList.add('success');
      window.location.href = '../dashboard/Dashboard.html';
    });

    setMode('login');
  }
}
