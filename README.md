# AI-Powered Online Examination System with Anti-Cheating Monitoring

A complete final-year project implementation using React, Tailwind CSS, Node.js, Express, MongoDB, JWT, Socket.io, browser webcam/microphone access, and optional OpenAI-based question generation.

## Project Architecture

```mermaid
flowchart LR
  Student["Student Browser"] --> React["React + Tailwind Frontend"]
  Teacher["Teacher Browser"] --> React
  React --> API["Express REST API"]
  React --> Socket["Socket.io Live Channel"]
  API --> Mongo["MongoDB"]
  API --> JWT["JWT Auth + Role Middleware"]
  API --> AI["OpenAI API or Local Fallback Generator"]
  API --> Logs["Proctoring Logs"]
  Socket --> Teacher
```

## Folder Structure

```text
backend/
  src/
    config/          MongoDB connection
    controllers/     MVC controllers
    middleware/      auth, role, validation, errors
    models/          User, Exam, Result, ProctoringLog
    routes/          REST API routes
    seed/            sample teacher, student, exam, result
    services/        AI generation and Socket.io
frontend/
  src/
    api/             Axios client
    components/      shared UI and protected routes
    context/         auth state
    hooks/           reusable data fetch hook
    pages/           common, student, teacher pages
docs/
  API.md
  ARCHITECTURE.md
  VIVA_QA.md
```

## Features

- Teacher and student signup/login with JWT and bcrypt password hashing
- Role-based protected routes
- Teacher dashboard, exam creation, AI paper generator, live monitoring, analytics
- Student dashboard, available exams, secure exam interface, results, profile
- Webcam and microphone permission gate before exam start
- Fullscreen exam mode with warning detection for tab switching, window blur, fullscreen exit, and missing camera frames
- Auto-submit after three warnings
- Proctoring logs persisted in MongoDB and streamed to teachers through Socket.io
- Optional OpenAI generation with deterministic fallback sample paper
- Responsive dark/light UI

## Installation

1. Install MongoDB locally or use MongoDB Atlas.
2. Copy environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update `backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/online_exam_system
JWT_SECRET=replace_with_a_long_random_secret
OPENAI_API_KEY=
```

4. Install dependencies:

```bash
npm run install:all
```

5. Seed sample data:

```bash
npm run seed
```

6. Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
npm run dev:frontend
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000/api`

Sample users after seeding:

- Teacher: `teacher@example.com` / `password123`
- Student: `student@example.com` / `password123`

## Database Schema

```mermaid
erDiagram
  USER ||--o{ EXAM : creates
  USER ||--o{ RESULT : submits
  USER ||--o{ PROCTORING_LOG : triggers
  EXAM ||--o{ RESULT : has
  EXAM ||--o{ PROCTORING_LOG : records

  USER {
    ObjectId _id
    string name
    string email
    string password
    string role
    string rollNumber
    string department
  }

  EXAM {
    ObjectId _id
    string title
    string subject
    string topic
    string difficulty
    number durationMinutes
    number totalMarks
    array questions
    ObjectId createdBy
  }

  RESULT {
    ObjectId _id
    ObjectId exam
    ObjectId student
    array answers
    number score
    number percentage
    number warnings
    boolean autoSubmitted
  }

  PROCTORING_LOG {
    ObjectId _id
    ObjectId exam
    ObjectId student
    string eventType
    string message
    string severity
    number warningCount
  }
```

## Exam Flow

1. Student logs in.
2. Student selects an available exam.
3. Browser asks for webcam and microphone permission.
4. Exam starts only after permissions and fullscreen are enabled.
5. Timer begins and anti-cheating listeners run.
6. Suspicious events create warnings and proctoring logs.
7. After three warnings, the exam auto-submits.
8. Answers are evaluated, result is saved, and the score appears in results.

## Deployment Guide

Backend deployment:

- Use Render, Railway, Fly.io, or an AWS/ Azure VM.
- Set production environment variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, optional `OPENAI_API_KEY`.
- Run `npm install --prefix backend`.
- Start with `npm start --prefix backend`.

Frontend deployment:

- Set `VITE_API_URL` to the deployed backend API URL.
- Set `VITE_SOCKET_URL` to the deployed backend origin.
- Run `npm run build --prefix frontend`.
- Deploy `frontend/dist` to Vercel, Netlify, or static hosting.

MongoDB:

- Use MongoDB Atlas for production.
- Whitelist the backend server IP or configure secure network access.

## Future Improvements

- Integrate face-api.js or MediaPipe for real multiple-face/no-face detection.
- Add email delivery for password reset tokens.
- Add PDF export with a server-side PDF library.
- Add Excel export using `xlsx`.
- Add question-bank CSV/XLSX upload endpoint.
- Add plagiarism detection for long-answer submissions.
- Add teacher review workflow for subjective answers.

## Documentation

- [API Documentation](docs/API.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Viva Questions and Answers](docs/VIVA_QA.md)
