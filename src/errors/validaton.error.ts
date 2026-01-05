import { AppError } from 'errors';

export class ValidationError extends AppError {
  public readonly code: string;
  public readonly field?: string;

  constructor(
    message: string,
    field?: string,
    code: string = 'VALIDATION_ERROR'
  ) {
    super(message, 400);
    this.code = code;
    this.field = field;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }

  toJson() {
    return {
      ...super.toJson(),
      code: this.statusCode,
      field: this.field,
    };
  }
}
