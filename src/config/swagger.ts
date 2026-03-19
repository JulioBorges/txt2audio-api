import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Free Audio API (Text-to-Speech)',
      version: '1.0.0',
      description:
        'API NodeJS de conversão de áudio utilizando a infraestrutura livre do Google TTS. Desenvolvida e integrada para uso com n8n.',
    },
    servers: [
      {
        url: '/api/v1',
        description: 'API Principal (v1)',
      },
    ],
    components: {
      securitySchemes: {
        ApiKeyAuth: {
          type: 'apiKey',
          in: 'header',
          name: 'X-API-Key',
          description: 'A chave configurada no .env via API_KEY local',
        },
      },
    },
    security: [
      {
        ApiKeyAuth: [],
      },
    ],
  },
  // Captura os comentários JSDoc nas rotas e nos controllers para gerar o JSON dinamicamente
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
