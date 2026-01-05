import { generateWords } from "utils";

export class FakeAiService {
  async translate(sentence: string, targetLanguage: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate API request delay

    return `${generateWords(sentence.split(" ").length)} (${targetLanguage})`;
  }
}
