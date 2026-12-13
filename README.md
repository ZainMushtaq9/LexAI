# LexAI

AI-Powered Legal Aid Platform for Pakistan 🇵🇰⚖️

## Features
- 🤖 AI Legal Chat (Urdu + English) powered by Google Gemini
- 📄 AI-Generated Complaint Letters with PDF export
- 🗺️ Legal Office Finder with map integration
- 📋 Case Tracking System
- 👤 Anonymous Mode (3 free questions without registration)
- 🔐 User Authentication with JWT
- 👨‍💼 Admin Panel with stats dashboard

## Tech Stack
- **Backend**: Express.js + SQLite (better-sqlite3)
- **Frontend**: React + Vite
- **AI**: Google Gemini 1.5 Flash
- **Auth**: JWT + bcrypt

## Quick Start

### Backend
```bash
cd lexai-backend
npm install
node src/utils/initDb.js
node src/utils/seedOffices.js
npm run dev
```

### Frontend
```bash
cd lexai-frontend
npm install
npm run dev
```

### Environment Variables
Copy `.env.example` to `.env` in both folders and fill in your API keys.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| POST | /api/ai/chat | AI legal chat |
| POST | /api/ai/generate-letter | Generate complaint letter |
| GET | /api/offices | List legal offices |
| GET | /api/categories | List law categories |
| CRUD | /api/cases | Case tracking |
| GET | /api/admin/stats | Admin dashboard |

## Team
- Zain Mushtaq

## License
MIT

---

**Author:** Muhammad Zain Mushtaq — AI/ML Engineer & Data Scientist, Multan, Pakistan

**Portfolio:** [zainmushtaq9.github.io](https://zainmushtaq9.github.io/) · **LinkedIn:** [Muhammad Zain Mushtaq](https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2)

**Free tools:** [CreatorToolbox](https://zainmushtaq9.github.io/creator-toolbox/) — 60 free online tools for creators, no sign-up
