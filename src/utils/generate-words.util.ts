import { generate } from "random-words";

export function generateWords(wordsCount: number): string {
  return generate({ exactly: wordsCount, join: " " });
}