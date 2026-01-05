import { TranslationPage } from 'pages';
import { TranslationProvider } from 'contexts';

const App = () => {
  return (
    <TranslationProvider>
      <TranslationPage />
    </TranslationProvider>
  );
};

export default App;
