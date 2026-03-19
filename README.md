# 🎙️ Free Audio API (Text-to-Speech)

A high-performance Node.js API that provides seamless text-to-speech (TTS) conversion using the free Google TTS infrastructure. Engineered for speed and reliability, this API is ideal for automation workflows, specifically designed for integration with platforms like **n8n**.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-green.svg)](https://nodejs.org/)

---

## ✨ Features

- **Free TTS:** Leverage Google's TTS engine without complex cloud project configurations.
- **n8n Friendly:** Optimized for automation tools with direct binary audio responses.
- **Secure:** Built-in API Key authentication.
- **Reliable:** Input validation using **Zod** and secure headers with **Helmet**.
- **Modern:** Written in **TypeScript** for better maintainability.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/txt2audio-api.git
   cd txt2audio-api
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your secret keys:

   ```env
   PORT=3000
   API_KEY=your_secret_api_key_here
   ```

4. **Run in development mode:**

   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

---

## 📖 API Documentation

The API includes a built-in Swagger interface for interactive documentation.

- **Swagger UI:** `http://localhost:3000/api-docs`

### Authentication

All requests require the `X-API-Key` header:

- `X-API-Key: <your_api_key>`

### Endpoints

#### `POST /api/v1/text-to-speech`

Converts provided text into an OGG audio file.

**Request Body:**

```json
{
  "text": "Hello, this is a voice test.",
  "language": "en"
}
```

- `text` (Required): The text string to convert (max 3000 characters).
- `language` (Optional): ISO language code (e.g., `pt`, `en`, `es`). Default is `pt`.

**Success Response (200 OK):**
Returns a binary audio stream (`audio/ogg`).

#### `GET /health`

Returns the API status in JSON format.

- **Response:** `{ "status": "OK", "timestamp": "..." }`

#### `GET /status`

Alias for `/health`.

---

## 🛠️ Technology Stack

- **Framework:** [Express](https://expressjs.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Validation:** [Zod](https://zod.dev/)
- **Security:** [Helmet](https://helmetjs.github.io/)
- **Documentation:** [Swagger](https://swagger.io/)
- **Engine:** `google-tts-api` & `ffmpeg`

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) to learn how to get involved.
