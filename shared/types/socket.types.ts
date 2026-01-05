export type TranslateTextRequest = {
  sentence: string;
  targetLanguage: string;
};

export type TranslateTextResponse = {
  translated: string;
  original: string;
};
