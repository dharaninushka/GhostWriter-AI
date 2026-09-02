# GhostWriter AI ✍️

GhostWriter AI is an AI-powered email reply generator. Paste in an email, pick a tone, and get a ready-to-send reply — either through a standalone web app or directly inside Gmail via a Chrome extension.

It's powered by Google's Gemini API under the hood, with a Spring Boot backend acting as the bridge between the frontend/extension and Gemini..

## Features

- 🤖 Generates professional email replies using Gemini AI
- 🎭 Choose a tone: Professional, Casual, or Friendly
- 🌐 Standalone React web app for generating replies
- 📧 Chrome extension that adds an "AI Reply" button directly inside Gmail's compose window
- 📋 One-click copy to clipboard

## Tech Stack

**Backend**
- Java 21
- Spring Boot 4.1.0
- Spring WebClient (reactive HTTP client)
- Lombok
- Maven

**Frontend**
- React
- Material UI (MUI)
- Axios

**Browser Extension**
- Vanilla JavaScript (Chrome Extension, Manifest V3)
- MutationObserver for detecting Gmail's compose window

**AI**
- Google Gemini API (`gemini-flash-latest`)

## Project Structure

```
ghostWriter/
├── ghostWriterAI-backend/     # Spring Boot API
│   ├── src/main/java/com/writer/ghostWriter/app/
│   │   ├── EmailGeneratorController.java
│   │   ├── EmailGeneratorService.java
│   │   ├── EmailRequest.java
│   │   └── WebClientConfig.java
│   ├── src/main/resources/application.properties
│   └── pom.xml
├── ghostWriterAI-react/       # React web app
│   ├── src/App.jsx
│   └── package.json
└── ghostWriterAI-ex/          # Chrome extension for Gmail
    ├── content.js
    └── manifest.json
```

## Getting Started

### Prerequisites

- Java 21 (JDK)
- Node.js + npm
- Maven (or use the included `mvnw` wrapper)
- A Google Gemini API key ([Google AI Studio](https://aistudio.google.com))
- Google Chrome (for the extension)

### 1. Backend Setup

```bash
cd ghostWriterAI-backend
```

Add your Gemini API key. In `src/main/resources/application.properties`:

```properties
gemini.api.url=https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=
gemini.api.key=YOUR_GEMINI_API_KEY_HERE
```

> ⚠️ Don't commit a real API key to GitHub. See the [Environment Variables](#environment-variables) section below.

Run the backend:

```bash
./mvnw spring-boot:run
```

The API will start on `http://localhost:8080`.

### 2. Frontend Setup

```bash
cd ghostWriterAI-react
npm install
npm run dev
```

The web app will start (typically on `http://localhost:5173`) and talk to the backend at `http://localhost:8080/api/email/generate`.

### 3. Chrome Extension Setup

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `ghostWriterAI-ex/` folder
5. Open Gmail, click **Compose**, and look for the **AI Reply** button in the toolbar

> Whenever you edit the extension's code, click the reload icon on the extension's card in `chrome://extensions`, then hard-refresh Gmail — Chrome caches content scripts and won't pick up changes with just a page refresh.

## Environment Variables

This project reads the Gemini API key from an environment variable rather than hardcoding it, so `application.properties` is safe to commit as-is:

```properties
gemini.api.key=${GEMINI_KEY}
```

To run it yourself, set `GEMINI_KEY` as an environment variable before starting the backend:

**In IntelliJ:**
`Run → Edit Configurations → Environment variables → GEMINI_KEY=your_key_here`

**In a terminal (Mac/Linux):**
```bash
export GEMINI_KEY=your_key_here
./mvnw spring-boot:run
```

**In a terminal (Windows PowerShell):**
```powershell
$env:GEMINI_KEY="your_key_here"
./mvnw spring-boot:run
```

## How It Works

1. User submits an email + tone (via the web app or the Gmail extension button)
2. The backend builds a prompt from the input and sends it to Gemini's `generateContent` endpoint
3. Gemini returns a JSON response containing the generated reply
4. The backend extracts just the reply text and sends it back
5. The frontend/extension displays the reply, ready to copy or insert directly into Gmail

## API Reference

**POST** `/api/email/generate`

Request body:
```json
{
  "emailContent": "Hi, can we reschedule our meeting to Friday?",
  "tone": "friendly"
}
```

Response: plain text string containing the generated reply.

## Roadmap / Ideas

- [ ] Support additional tones or custom tone input
- [ ] Add subject line generation
- [ ] Add loading/error states inside the Gmail extension UI
- [ ] Deploy the backend so the extension works without running it locally

## License

Add your preferred license here (e.g. MIT).
