import { AppError } from 'errors';

export class TranslationError extends AppError {
  public readonly code: string = 'TRANSLATION_ERROR';

  constructor(message: string, code: string = 'TRANSLATION_ERROR') {
    super(message);
    this.code = code;
    Object.setPrototypeOf(this, TranslationError.prototype);
  }
}
