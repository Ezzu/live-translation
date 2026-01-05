import { IntlProvider } from 'react-intl';
import { Toaster } from 'react-hot-toast';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { messages } from './i18n/messages/index.ts';

const locale = 'en';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IntlProvider
      locale={locale}
      messages={messages[locale]}
      defaultLocale="en"
    >
      <App />
      <Toaster />
    </IntlProvider>
  </StrictMode>
);
