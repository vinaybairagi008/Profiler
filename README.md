# Profiler — Online Slam Book App

A full stack MERN web application that brings the classic slam book experience online.
Users create a personalised quiz about themselves, share it with friends via a unique link,
and collect responses — then view everyone who played and their scores.

🔗 **Live Demo:** https://profiler-rouge.vercel.app

---

## Features

- Enter your name to create your personal Profiler
- Answer 10 predefined personality-style questions about yourself
- Get a unique shareable link after completing your quiz
- Friends open your link, answer the same questions about you, and get scored
- View all responses by name on your personal results page
- Friends can create their own Profiler directly from your results page

---

## Tech Stack

**Frontend**
- React.js — component architecture and routing
- React Router DOM — multi-page navigation (home, quiz, results, share)
- CSS — custom responsive styling

**Backend** *(separate repo — [Profiler-API](https://github.com/vinaybairagi008/Profiler-API))*
- Node.js + Express.js — REST API server
- MySQL — relational database for storing users, questions, and responses
- Deployed on Render *(in progress)*

---

## Project Structure
```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level page components
│   ├── Home          # Name entry — game start
│   ├── Quiz          # 10-question flow
│   ├── Results       # Shareable link + response viewer
│   └── Play          # Friend's answer flow via shared link
├── services/         # API call handlers
└── App.js            # Route configuration
```

---

## Getting Started Locally

### Prerequisites
- Node.js v16+
- Backend API running (see [Profiler-API](https://github.com/vinaybairagi008/Profiler-API))

### Installation
```bash
git clone https://github.com/vinaybairagi008/Profiler.git
cd Profiler
npm install
```

### Environment Setup

Create a `.env` file in the root:
```env
REACT_APP_API_URL=http://localhost:5000
```

### Run
```bash
npm start
```

App runs at `http://localhost:3000`

---

## Deployment

Frontend is deployed on **Vercel** via GitHub integration.
Every push to `main` triggers an automatic redeployment.

Set the following environment variable on Vercel:
```
REACT_APP_API_URL = <your-render-backend-url>
```

---

## Roadmap

- [x] Core quiz flow and shareable link
- [x] Response tracking by player name
- [x] Vercel deployment
- [ ] JWT authentication and user accounts
- [ ] Dashboard to manage multiple Profilers
- [ ] Backend deployment on Render
- [ ] Score analytics and leaderboard

---

## Author

**Vinay Bairagi** — Full Stack Developer
[LinkedIn](https://www.linkedin.com/in/vinaybairagi) · [GitHub](https://github.com/vinaybairagi008)
