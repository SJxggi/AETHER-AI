<p align="center">
  <img src="assets/readme-banner.png" alt="AETHER AI - Your intelligence. Without limits." width="100%">
</p>

<h1 align="center">✦ AETHER AI</h1>

<p align="center">
  <strong>Your intelligence. Without limits.</strong><br>
  A minimal, modern AI assistant built for curiosity, creativity, and productivity.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-8B5CF6?style=for-the-badge" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/Status-Active-22C55E?style=for-the-badge" alt="Status Active">
  <img src="https://img.shields.io/badge/Platform-Web-64748B?style=for-the-badge" alt="Platform Web">
</p>

---

## ◈ Overview

**AETHER AI** is a personal AI assistant featuring a clean interface, responsive design, and an AI-powered conversation experience. It is designed to keep things simple, fast, and intuitive.

## ✨ Features

- 🤖 **AI Conversations** – AI-powered responses through the OpenAI API.
- 💬 **Interactive Chat** – Send messages and receive responses.
- 🗂️ **Chat History** – Save conversations locally in your browser.
- 🎨 **Minimal Interface** – Clean typography and premium visual design.
- 🌙 **Dark Mode** – Switch between light and dark themes.
- 📱 **Responsive Design** – Designed for mobile and desktop screens.
- 🔐 **Separate Backend** – API requests are handled by a dedicated server.
- 🚀 **Online Deployment** – Frontend on GitHub Pages and backend on Render.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Interface and styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | API server |
| OpenAI API | AI responses |
| GitHub Pages | Frontend hosting |
| Render | Backend hosting |

## 📁 Project Structure

```text
AETHER-AI/
├── assets/
│   ├── logo.svg
│   ├── favicon.svg
│   └── readme-banner.png
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## 🚀 Live Project

| Component | Link |
|---|---|
| Website | [Open AETHER AI](https://sjxggi.github.io/AETHER-AI/) |
| Backend API | [Render API](https://aether-ai-ga7e.onrender.com) |
| Source Code | [GitHub Repository](https://github.com/SJxggi/AETHER-AI) |

> The website link becomes active after GitHub Pages deployment is complete.

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/SJxggi/AETHER-AI.git
cd AETHER-AI
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-5.5
FRONTEND_ORIGIN=http://localhost:5500
PORT=3000
```

Keep your real API key private. Never commit `.env` or place the key in frontend JavaScript.

### 4. Start the backend

```bash
npm start
```

### 5. Serve the frontend

Use a local development server to serve the repository's root folder, then open the local address in your browser.

## 🔐 Security

- Store API keys in backend environment variables.
- Never commit `.env` files.
- `.env.example` should contain placeholders only.
- Do not expose API credentials in browser code.

**Note:** OpenAI API usage is separate from a ChatGPT subscription and may incur charges.

## 🗺️ Roadmap

- [x] Responsive chat interface
- [x] AI backend integration
- [x] Local conversation history
- [x] Theme switching
- [x] GitHub repository setup
- [ ] Markdown response formatting
- [ ] Code syntax highlighting
- [ ] File and document support
- [ ] Voice interaction

## 👨‍💻 Developer

**Created by [SJxggi](https://github.com/SJxggi)**

Built with curiosity, creativity, and code.

---

<p align="center">
  <strong>AETHER AI</strong><br>
  <sub>Think beyond the ordinary. ✦</sub>
</p>
