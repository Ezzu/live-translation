import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { useSpeechRecognition } from 'hooks';

function App() {
  const { start, stop } = useSpeechRecognition();

  return (
    <>
      <button onClick={start}>Start Recognition</button>
      <button onClick={stop}>Stop Recognition</button>
    </>
  );
}

export default App;
