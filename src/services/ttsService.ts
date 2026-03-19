import * as googleTTS from 'google-tts-api';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegPath from 'ffmpeg-static';
import { PassThrough } from 'stream';

if (ffmpegPath) {
  ffmpeg.setFfmpegPath(ffmpegPath);
}

/**
 * Converte o texto em um Buffer contendo os dados do áudio OGG (Opus)
 * usando a API do Google TTS e transcodificando via FFmpeg (O WhatsApp exige esse formato n8n).
 */
export const generateSpeech = async (text: string, language: string = 'pt'): Promise<Buffer> => {
  // google-tts-api allows getting base64 strings
  // We can use getAllAudioBase64 for texts up to unlimited characters since it chunks them
  const results = await googleTTS.getAllAudioBase64(text, {
    lang: language,
    slow: false,
    host: 'https://translate.google.com',
    timeout: 10000,
  });

  // We concatenate the base64 chunks returned by the API
  const buffers = results.map((result) => Buffer.from(result.base64, 'base64'));
  const mp3Buffer = Buffer.concat(buffers);

  // Transcode MP3 to OGG (libopus) for WhatsApp compatibility
  return new Promise((resolve, reject) => {
    const inputStream = new PassThrough();
    inputStream.end(mp3Buffer);

    const chunks: Buffer[] = [];
    const outputStream = new PassThrough();

    outputStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
    outputStream.on('end', () => resolve(Buffer.concat(chunks)));
    outputStream.on('error', reject);

    ffmpeg(inputStream)
      .inputFormat('mp3')
      .toFormat('ogg')
      .audioCodec('libopus')
      .on('error', (err) => reject(new Error('Erro na conversão FFmpeg: ' + err.message)))
      .pipe(outputStream, { end: true });
  });
};
