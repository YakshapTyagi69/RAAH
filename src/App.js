import { Home } from './features/home/Home.js';
import { Login } from './features/login/Login.js';
import { Dashboard } from './features/dashboard/Dashboard.js';
import { SOSButton } from './features/sos/SOSButton.js';
import { DoctorJiChat } from './features/doctor-ji/DoctorJiChat.js';
import { LanguageSwitcher } from './features/language/LanguageSwitcher.js';

const app = () => {
  const path = window.location.pathname;
  if (path.includes('/dashboard/')) {
    const dashboard = new Dashboard();
    const sos = new SOSButton();
    const chat = new DoctorJiChat();
    const language = new LanguageSwitcher();
    dashboard.init();
    sos.init();
    chat.init();
    language.init();
  } else if (path.includes('/login/')) {
    const login = new Login();
    const language = new LanguageSwitcher();
    login.init();
    language.init();
  } else {
    const home = new Home();
    const language = new LanguageSwitcher();
    home.init();
    language.init();
  }
};

app();
