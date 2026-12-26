import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ApiProvider, restoreSession } from '@nilayku/api-client';
import { ThemeProvider, ToastProvider } from '@nilayku/ui';
// theme.css diimpor sekali oleh @nilayku/ui (index.tsx).
import '@nilayku/ui/src/styles.css';
import App from './app';

if ('serviceWorker' in navigator) {
  // BASE_URL = '/exam/' di produksi (vite base) agar SW terdaftar pada scope yang benar.
  window.addEventListener('load', () =>
    navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {}),
  );
}

// Pulihkan sesi (rotasi refresh token) sebelum render pertama agar route guard
// tidak memantul ke /login saat reload; offline gagal cepat dan tetap render.
restoreSession().finally(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ThemeProvider>
        <ToastProvider>
          <ApiProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ApiProvider>
        </ToastProvider>
      </ThemeProvider>
    </React.StrictMode>,
  );
});
