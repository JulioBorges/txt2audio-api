"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSpeechToText = void 0;
const puterService_1 = require("../services/puterService");
const handleSpeechToText = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Audio file is required' });
        }
        const buffer = req.file.buffer;
        const mimeType = req.file.mimetype;
        const filename = req.file.originalname;
        const transcription = await (0, puterService_1.transcribeAudio)(buffer, mimeType, filename);
        res.status(200).json({
            success: true,
            data: {
                text: transcription
            }
        });
    }
    catch (err) {
        next(err);
    }
};
exports.handleSpeechToText = handleSpeechToText;
