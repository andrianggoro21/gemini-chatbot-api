# Gemini Chatbot API

Chatbot sederhana berbasis web menggunakan Google Gemini AI dengan backend Express.js. Semua respons AI diberikan dalam Bahasa Indonesia.

## Tech Stack

- **Backend:** Node.js, Express.js
- **AI:** Google Gemini 2.5 Flash (`@google/genai`)
- **Frontend:** HTML, CSS, JavaScript (static files)

## Struktur Project

```
gemini-chatbot-api/
├── index.js          # Entry point server
├── public/
│   ├── index.html    # Halaman chat
│   └── style.css     # Styling
└── package.json
```

## Instalasi

```bash
npm install
```

Buat file `.env` di root project:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

## Menjalankan Server

```bash
npm start
```

Buka browser di `http://localhost:3000`

## API Endpoint

### `POST /api/chat`

**Request Body:**
```json
{
  "conversation": [
    { "role": "user", "text": "Halo, siapa kamu?" }
  ]
}
```

**Response:**
```json
{
  "result": "Halo! Saya adalah asisten AI yang siap membantu Anda."
}
```

> Dapatkan API key di [Google AI Studio](https://aistudio.google.com/)
