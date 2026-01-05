import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { TranslationService } from 'services';
import { FakeAiService } from 'externals';

jest.mock('externals', () => ({
  FakeAiService: jest.fn().mockImplementation(() => ({
    translate: jest.fn(),
  })),
}));

describe('TranslationService', () => {
  let translationService: TranslationService;
  let mockFakeAiService: jest.Mocked<FakeAiService>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockFakeAiService = new FakeAiService() as jest.Mocked<FakeAiService>;
    translationService = new TranslationService(mockFakeAiService);
  });

  it('should translate text correctly', async () => {
    // Preparing
    const sentence = 'Hello, world!';
    const targetLanguage = 'es';
    const translatedText = '¡Hola, mundo!';

    mockFakeAiService.translate.mockResolvedValue(translatedText);

    // Executing
    const result = await translationService.translateText(
      sentence,
      targetLanguage
    );

    // Asserting
    expect(mockFakeAiService.translate).toHaveBeenCalledWith(
      sentence,
      targetLanguage
    );
    expect(mockFakeAiService.translate).toHaveBeenCalledTimes(1);
    expect(result).toBe(translatedText);
  });
});
