"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ttsController_1 = require("../controllers/ttsController");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
/**
 * @openapi
 * tags:
 *   name: Audio
 *   description: Endpoints for Audio processing using Google TTS
 */
// Secure all routes in this router with API Key verification
router.use(auth_1.requireApiKey);
/**
 * @openapi
 * /text-to-speech:
 *   post:
 *     summary: Converte Texto para Áudio (TTS)
 *     tags: [Audio]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - text
 *             properties:
 *               text:
 *                 type: string
 *                 description: O texto para ser convertido em áudio.
 *                 example: "O Node.js será o motor da sua aplicação inovadora."
 *               language:
 *                 type: string
 *                 description: "Opcional. Código da linguagem. Default: pt"
 *                 example: "pt"
 *     responses:
 *       200:
 *         description: Áudio binário retornado com sucesso.
 *         content:
 *           audio/ogg:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Request inválido (validação falhou).
 *       401:
 *         description: Unauthorized. API Key faltando.
 *       403:
 *         description: Forbidden. API Key é inválida.
 *       500:
 *         description: Erro interno ao solicitar o áudio.
 */
router.post('/text-to-speech', ttsController_1.handleTextToSpeech);
exports.default = router;
