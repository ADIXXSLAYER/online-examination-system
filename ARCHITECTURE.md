# System Architecture

## Clean Architecture Overview

The project follows an MVC-style backend and component-based frontend.

```mermaid
flowchart TB
  subgraph Frontend["React Frontend"]
    Pages["Pages"]
    Components["Reusable Components"]
    Context["Auth Context"]
    APIClient["Axios API Client"]
  end

  subgraph Backend["Express Backend"]
    Routes["Routes"]
    Middleware["Auth, Role, Validation, Security"]
    Controllers["Controllers"]
    Services["AI and Socket Services"]
    Models["Mongoose Models"]
  end

  Pages --> Components
  Pages --> Context
  Pages --> APIClient
  APIClient --> Routes
  Routes --> Middleware
  Middleware --> Controllers
  Controllers --> Services
  Controllers --> Models
  Models --> MongoDB[(MongoDB)]
```

## Security Design

- Passwords are hashed using bcrypt before storage.
- JWT contains only user id and role.
- Protected routes require a valid bearer token.
- Role middleware blocks teacher-only and student-only actions.
- `helmet`, rate limiting, CORS, JSON size limits, and Mongo sanitization reduce common API risks.
- Student exam fetch hides `correctAnswer`.
- Suspicious activity is stored permanently in proctoring logs.

## Anti-Cheating Monitoring

Implemented browser-side rules:

- Webcam and microphone permission required before exam start.
- Fullscreen is requested before the exam starts.
- `visibilitychange` detects tab switching or browser minimization.
- `blur` detects focus loss.
- `fullscreenchange` detects fullscreen exit.
- Camera readiness check detects missing video frames.
- After three warnings, frontend submits the exam automatically.
- Every warning is sent to `/api/proctoring/logs` and broadcast to teachers over Socket.io.

Production improvement:

- Add MediaPipe or face-api.js for real multiple-face/no-face detection. The current implementation is structured for this by logging `NO_FACE` and `MULTIPLE_FACES` event types.

## AI Question Paper Generation

The backend exposes `/api/ai/generate-paper`.

- If `OPENAI_API_KEY` is configured, it calls OpenAI and requests structured JSON.
- If no API key is configured, it returns a deterministic fallback paper, including the required Data Structures sample.

## Result Calculation

- MCQ answers are auto-scored by exact case-insensitive match.
- Short and long answers are stored but receive zero by default, so a teacher review workflow can be added.
- Result stores score, percentage, warnings, auto-submit status, and submitted timestamp.
