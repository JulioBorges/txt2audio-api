import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { generateSpeech } from '../services/ttsService';

const ttsSchema = z.object({
  text: z.string().min(1, 'Text cannot be empty').max(3000, 'Text exceeds maximum length'),
  language: z.string().optional(),
});

export const handleTextToSpeech = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate payload
    const parsed = ttsSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Invalid input',
        details: parsed.error.issues,
      });
    }

    const { text, language } = parsed.data;

    // Generate audio buffer
    const audioBuffer = await generateSpeech(text, language);

    res.set({
      'Content-Type': 'audio/ogg',
      'Content-Length': audioBuffer.length,
    });

    res.status(200).send(audioBuffer);
  } catch (err) {
    next(err);
  }
};
