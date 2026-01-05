import type { ReactNode } from 'react';
import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useTranslationContext } from 'hooks';
import { TranslationContext } from 'contexts';

describe('useTranslationContext', () => {
  it('should throw error when used outside TranslationProvider', () => {
    expect(() => {
      renderHook(() => useTranslationContext());
    }).toThrow(
      'useTranslationContext must be used within a TranslationProvider'
    );
  });

  it('should return context when used inside TranslationProvider', () => {
    const mockContext = {
      results: [],
      setResults: () => {},
      isRecording: false,
      startRecording: () => {},
      stopRecording: () => {},
      targetLanguage: 'en',
      setTargetLanguage: () => {},
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <TranslationContext.Provider value={mockContext}>
        {children}
      </TranslationContext.Provider>
    );

    const { result } = renderHook(() => useTranslationContext(), { wrapper });
    expect(result.current).toBe(mockContext);
  });
});
