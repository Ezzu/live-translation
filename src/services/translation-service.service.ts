import { TranslationError, ValidationError } from 'errors';
import { FakeAiService } from 'externals';

export class TranslationService {
  constructor(private readonly aiService: FakeAiService) {}

  async translateText(
    sentence: string,
    targetLanguage: string
  ): Promise<string> {
    try {
      if (!sentence || typeof sentence !== 'string') {
        throw new ValidationError(
          'Invalid sentence provided for translation.',
          'sentence'
        );
      }

      if (!targetLanguage || typeof targetLanguage !== 'string') {
        throw new ValidationError(
          'Invalid target language provided for translation.',
          'targetLanguage'
        );
      }

      const translated = await this.aiService.translate(
        sentence,
        targetLanguage
      );

      if (!translated || typeof translated !== 'string') {
        throw new TranslationError(
          'Translation failed or returned invalid result.'
        );
      }

      return translated;
    } catch (error) {
      if (
        error instanceof ValidationError ||
        error instanceof TranslationError
      ) {
        throw error;
      }

      throw new TranslationError(
        'An unexpected error occurred during translation.'
      );
    }
  }
}
