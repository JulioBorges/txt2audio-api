"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSpeech = void 0;
const googleTTS = __importStar(require("google-tts-api"));
const fluent_ffmpeg_1 = __importDefault(require("fluent-ffmpeg"));
const ffmpeg_static_1 = __importDefault(require("ffmpeg-static"));
const stream_1 = require("stream");
if (ffmpeg_static_1.default) {
    fluent_ffmpeg_1.default.setFfmpegPath(ffmpeg_static_1.default);
}
/**
 * Converte o texto em um Buffer contendo os dados do áudio OGG (Opus)
 * usando a API do Google TTS e transcodificando via FFmpeg (O WhatsApp exige esse formato n8n).
 */
const generateSpeech = async (text, language = 'pt') => {
    // google-tts-api allows getting base64 strings
    // We can use getAllAudioBase64 for texts up to unlimited characters since it chunks them
    const results = await googleTTS.getAllAudioBase64(text, {
        lang: language,
        slow: false,
        host: 'https://translate.google.com',
        timeout: 10000,
    });
    // We concatenate the base64 chunks returned by the API
    const buffers = results.map(result => Buffer.from(result.base64, 'base64'));
    const mp3Buffer = Buffer.concat(buffers);
    // Transcode MP3 to OGG (libopus) for WhatsApp compatibility
    return new Promise((resolve, reject) => {
        const inputStream = new stream_1.PassThrough();
        inputStream.end(mp3Buffer);
        const chunks = [];
        const outputStream = new stream_1.PassThrough();
        outputStream.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        outputStream.on('end', () => resolve(Buffer.concat(chunks)));
        outputStream.on('error', reject);
        (0, fluent_ffmpeg_1.default)(inputStream)
            .inputFormat('mp3')
            .toFormat('ogg')
            .audioCodec('libopus')
            .on('error', (err) => reject(new Error('Erro na conversão FFmpeg: ' + err.message)))
            .pipe(outputStream, { end: true });
    });
};
exports.generateSpeech = generateSpeech;
