import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if ('serviceWorker' in navigator) {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Fail silently if service worker registration is blocked in restricted contexts
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);

