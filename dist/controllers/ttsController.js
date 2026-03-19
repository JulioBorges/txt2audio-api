"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleTextToSpeech = void 0;
const zod_1 = require("zod");
const ttsService_1 = require("../services/ttsService");
const ttsSchema = zod_1.z.object({
    text: zod_1.z.string().min(1, 'Text cannot be empty').max(3000, 'Text exceeds maximum length'),
    language: zod_1.z.string().optional()
});
const handleTextToSpeech = async (req, res, next) => {
    try {
        // Validate payload
        const parsed = ttsSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                error: 'Invalid input',
                details: parsed.error.issues
            });
        }
        const { text, language } = parsed.data;
        // Generate audio buffer
        const audioBuffer = await (0, ttsService_1.generateSpeech)(text, language);
        res.set({
            'Content-Type': 'audio/ogg',
            'Content-Length': audioBuffer.length
        });
        res.status(200).send(audioBuffer);
    }
    catch (err) {
        next(err);
    }
};
exports.handleTextToSpeech = handleTextToSpeech;
