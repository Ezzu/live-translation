import { Socket } from "socket.io";
import { TranslateTextRequest, TranslateTextResponse } from "shared";
import { TranslationService } from "services";
import { FakeAiService } from "externals";

const translationService = new TranslationService(new FakeAiService());

export function registerSocketHandlers(socket: Socket) {
  socket.on("translate:text", async (payload: TranslateTextRequest) => {
    const translated = await translationService.translateText(payload.sentence, payload.targetLanguage);

    const response: TranslateTextResponse = { translated, original: payload.sentence };

    socket.emit("translate:text:response", response);
  });

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
}