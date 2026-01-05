import { TranslationService } from './translation-service.service';
import { FakeAiService } from 'externals';

describe('TranslationService - Happy Path', () => {
  let translationService: TranslationService;
  let mockAiService: jest.Mocked<FakeAiService>;

  beforeEach(() => {
    // Create a mock AI service with a jest mock function for translate
    mockAiService = {
      translate: jest.fn(),
    } as jest.Mocked<FakeAiService>;

    // Create a new instance of TranslationService with the mocked AI service
    translationService = new TranslationService(mockAiService);
  });

  describe('translateText', () => {
    it('should successfully translate a valid sentence to the target language', async () => {
      // Arrange
      const sentence = 'Hello world';
      const targetLanguage = 'Spanish';
      const expectedTranslation = 'Hola mundo (Spanish)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(mockAiService.translate).toHaveBeenCalledTimes(1);
      expect(mockAiService.translate).toHaveBeenCalledWith(
        sentence,
        targetLanguage
      );
    });

    it('should successfully translate a short sentence', async () => {
      // Arrange
      const sentence = 'Hi';
      const targetLanguage = 'French';
      const expectedTranslation = 'Bonjour (French)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(mockAiService.translate).toHaveBeenCalledWith(
        sentence,
        targetLanguage
      );
    });

    it('should successfully translate a long sentence', async () => {
      // Arrange
      const sentence =
        'This is a longer sentence that contains multiple words and should be translated properly';
      const targetLanguage = 'German';
      const expectedTranslation =
        'Das ist ein längerer Satz der mehrere Wörter enthält und richtig übersetzt werden sollte (German)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(mockAiService.translate).toHaveBeenCalledWith(
        sentence,
        targetLanguage
      );
    });

    it('should successfully translate with different target languages', async () => {
      // Arrange
      const sentence = 'Good morning';
      const languages = ['Spanish', 'French', 'German', 'Italian', 'Japanese'];

      for (const targetLanguage of languages) {
        const expectedTranslation = `Translated text (${targetLanguage})`;
        mockAiService.translate.mockReturnValue(expectedTranslation as any);

        // Execute
        const result = await translationService.translateText(
          sentence,
          targetLanguage
        );

        // Assert
        expect(result).toBe(expectedTranslation);
        expect(mockAiService.translate).toHaveBeenCalledWith(
          sentence,
          targetLanguage
        );
      }

      // Verify the mock was called for each language
      expect(mockAiService.translate).toHaveBeenCalledTimes(languages.length);
    });

    it('should successfully translate sentences with special characters', async () => {
      // Arrange
      const sentence = 'Hello! How are you? I am fine.';
      const targetLanguage = 'Spanish';
      const expectedTranslation = '¡Hola! ¿Cómo estás? Estoy bien. (Spanish)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(mockAiService.translate).toHaveBeenCalledWith(
        sentence,
        targetLanguage
      );
    });

    it('should handle sentences with numbers and special characters', async () => {
      // Arrange
      const sentence = 'There are 123 apples and 456 oranges!';
      const targetLanguage = 'French';
      const expectedTranslation = 'Il y a 123 pommes et 456 oranges! (French)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(mockAiService.translate).toHaveBeenCalledWith(
        sentence,
        targetLanguage
      );
    });

    it('should successfully translate when AI service returns a valid string', async () => {
      // Arrange
      const sentence = 'Test sentence';
      const targetLanguage = 'Portuguese';
      const expectedTranslation = 'Frase de teste (Portuguese)';

      mockAiService.translate.mockReturnValue(expectedTranslation as any);

      // Execute
      const result = await translationService.translateText(
        sentence,
        targetLanguage
      );

      // Assert
      expect(result).toBe(expectedTranslation);
      expect(typeof result).toBe('string');
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
