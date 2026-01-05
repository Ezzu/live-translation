import toast from 'react-hot-toast';
import { useSpeechRecognition } from 'hooks';
import {
  createContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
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

// Maximum number of translations to keep in memory
const MAX_RESULTS = 100;

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [targetLanguage, setTargetLanguage] = useState<string>('en');
  const [results, setResults] = useState<TranslateTextResponse[]>([]);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // Memoize translateMessage to prevent recreation on every render
  const translateMessage = useCallback(
    (message: string) => {
      const payload: TranslateTextRequest = {
        sentence: message,
        targetLanguage,
      };
      socket.emit('translate:text', payload);
    },
    [targetLanguage]
  );

  const { start, stop } = useSpeechRecognition({ onAdd: translateMessage });

  // Memoize socket event handlers to prevent unnecessary re-registrations
  const handleTranslationResponse = useCallback(
    (response: TranslateTextResponse) => {
      setResults((prevResults) => {
        const newResults = [...prevResults, response];
        // Limit results to prevent memory issues
        return newResults.length > MAX_RESULTS
          ? newResults.slice(-MAX_RESULTS)
          : newResults;
      });
    },
    []
  );

  const handleTranslationError = useCallback((error: TranslationErrorType) => {
    toast.error(error.message);
  }, []);

  useEffect(() => {
    socket.on('translate:text:response', handleTranslationResponse);
    socket.on('translate:text:error', handleTranslationError);

    return () => {
      socket.off('translate:text:response', handleTranslationResponse);
      socket.off('translate:text:error', handleTranslationError);
    };
  }, [handleTranslationResponse, handleTranslationError]);

  // Memoize callbacks to prevent recreation
  const startRecording = useCallback(() => {
    setIsRecording(true);
    start();
  }, [start]);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    stop();
  }, [stop]);

  // Memoize the context value to prevent unnecessary re-renders of consumers
  const contextValue = useMemo(
    () => ({
      targetLanguage,
      setTargetLanguage,
      results,
      isRecording,
      startRecording,
      stopRecording,
    }),
    [targetLanguage, results, isRecording, startRecording, stopRecording]
  );

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}

export { TranslationContext };
