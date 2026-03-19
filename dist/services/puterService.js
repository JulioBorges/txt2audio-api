"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSpeech = exports.transcribeAudio = exports.puter = void 0;
const init_cjs_1 = __importDefault(require("@heyputer/puter.js/src/init.cjs"));
// Polyfill for Puter.js in Node environment
if (typeof globalThis.Blob === 'undefined') {
    globalThis.Blob = require('buffer').Blob;
}
if (typeof globalThis.FileReader === 'undefined') {
    class DummyFileReader {
        onload;
        onerror;
        readAsDataURL(blob) {
            blob.arrayBuffer().then((ab) => {
                const base64 = Buffer.from(ab).toString('base64');
                const pType = blob.type || 'audio/mpeg';
                if (this.onload) {
                    this.onload({ target: { result: `data:${pType};base64,${base64}` } });
                }
            }).catch((err) => {
                if (this.onerror)
                    this.onerror(err);
            });
        }
    }
    globalThis.FileReader = DummyFileReader;
}
// Polyfill arrayBuffer for Node.js Buffer (since Axios returns a Buffer in older Node.js versions)
if (typeof Buffer !== 'undefined' && !Buffer.prototype.arrayBuffer) {
    Buffer.prototype.arrayBuffer = async function () {
        return this.buffer.slice(this.byteOffset, this.byteOffset + this.byteLength);
    };
}
exports.puter = init_cjs_1.default.init(process.env.PUTER_AUTH_TOKEN || undefined);
const transcribeAudio = async (buffer, mimeType, originalName) => {
    const base64Data = buffer.toString('base64');
    const dataUri = `data:${mimeType};base64,${base64Data}`;
    const result = await exports.puter.ai.speech2txt(dataUri);
    return typeof result === 'string' ? result : result.text;
};
exports.transcribeAudio = transcribeAudio;
const generateSpeech = async (text, language, voice, engine) => {
    const options = { text };
    if (language)
        options.language = language;
    if (voice)
        options.voice = voice;
    if (engine)
        options.engine = engine;
    // txt2speech returns a dummy Audio object in Node.js (via the polyfills above)
    // where audioObj.src is a data URI starting with data:...;base64,
    const audioObj = await exports.puter.ai.txt2speech(text, options);
    const dataUri = audioObj.src;
    if (typeof dataUri === 'string' && dataUri.startsWith('data:')) {
        const base64 = dataUri.split(',')[1];
        return Buffer.from(base64, 'base64');
    }
    throw new Error('Failed to generate audio stream from Puter.js');
};
exports.generateSpeech = generateSpeech;
