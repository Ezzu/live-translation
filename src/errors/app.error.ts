export class AppError extends Error {
  public readonly statusCode: number;
  public readonly timestamp: Date;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
    this.timestamp = new Date();
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
