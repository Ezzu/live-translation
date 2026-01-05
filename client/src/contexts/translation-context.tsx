import toast from 'react-hot-toast';
import { useSpeechRecognition } from 'hooks';
import { createContext, useEffect, useState, type ReactNode } from 'react';
import { socket } from 'realtime';
import type { TranslateTextRequest, TranslateTextResponse } from 'shared';

interface TranslationContextType {
  targetLanguage: string;
  setTargetLanguage: (lang: string) => void;
  results: TranslateTextResponse[];
  isRecording: boolean;
  startRecording: () => void;
  stopRecording: () => void;
}

type TranslationErrorType = {
  message: string;
  field?: string;
};

const TranslationContext = createContext<TranslationContextType | undefined>(
  undefined
);

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [targetLanguage, setTargetLanguage] = useState<string>('en');
  const [results, setResults] = useState<TranslateTextResponse[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  const translateMessage = (message: string) => {
    const payload: TranslateTextRequest = { sentence: message, targetLanguage };
    socket.emit('translate:text', payload);
  };

  const { start, stop } = useSpeechRecognition({ onAdd: translateMessage });

  useEffect(() => {
    socket.on('translate:text:response', (response) => {
      setResults((prevResults) => [...prevResults, response]);
    });

    socket.on('translate:text:error', (error: TranslationErrorType) => {
      toast.error(error.message);
    });

    return () => {
      socket.off('translate:text:response');
      socket.off('translate:text:error');
    };
  }, []);

  const startRecording = () => {
    setIsRecording(true);
    start();
  };

  const stopRecording = () => {
    setIsRecording(false);
    stop();
  };

  return (
    <TranslationContext.Provider
      value={{
        targetLanguage,
        setTargetLanguage,
        results,
        isRecording,
        startRecording,
        stopRecording,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export { TranslationContext };
