import { Socket } from 'socket.io';
import { TranslateTextRequest, TranslateTextResponse } from 'shared';
import { TranslationService } from 'services';
import { FakeAiService } from 'externals';
import { TranslationError, ValidationError } from 'errors';

const translationService = new TranslationService(new FakeAiService());

export function registerSocketHandlers(socket: Socket) {
  socket.on('translate:text', async (payload: TranslateTextRequest) => {
    try {
      if (!payload || typeof payload !== 'object') {
        throw new ValidationError(
          'Invalid payload: payload must be an object',
          'payload'
        );
      }

      const translated = await translationService.translateText(
        payload.sentence,
        payload.targetLanguage
      );

      const response: TranslateTextResponse = {
        translated,
        original: payload.sentence,
      };

      socket.emit('translate:text:response', response);
    } catch (error) {
      if (error instanceof ValidationError) {
        socket.emit('translate:text:error', {
          message: error.message,
          field: error.field,
        });
      } else if (error instanceof TranslationError) {
        socket.emit('translate:text:error', {
          message: error.message,
        });
      } else {
        socket.emit('translate:text:error', {
          message: 'An unexpected error occurred during translation.',
        });
      }
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
}
