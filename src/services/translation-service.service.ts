import { FakeAiService } from "externals";

export class TranslationService {
  constructor(private readonly aiService: FakeAiService) {}

  async translateText(sentence: string, targetLanguage: string): Promise<string> {
    return this.aiService.translate(sentence, targetLanguage);
  }
}
