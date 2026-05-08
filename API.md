# API Documentation

Base URL: `http://localhost:5000/api`

Use this header for protected routes:

```http
Authorization: Bearer <jwt_token>
```

## Auth APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Register teacher or student |
| POST | `/auth/login` | Public | Login with selected role |
| POST | `/auth/forgot-password` | Public | Generate reset token |
| POST | `/auth/reset-password` | Public | Reset password using token |
| GET | `/auth/me` | Authenticated | Current user profile |

Register body:

```json
{
  "name": "Aarav Kumar",
  "email": "student@example.com",
  "password": "password123",
  "role": "student",
  "rollNumber": "CSE2026001",
  "department": "Computer Science"
}
```

## Exam APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/exams` | Teacher/Student | Teacher sees own exams; student sees published exams |
| POST | `/exams` | Teacher | Create exam |
| GET | `/exams/:id` | Teacher/Student | Get exam; student response hides correct answers |
| PUT | `/exams/:id` | Teacher | Update exam |
| DELETE | `/exams/:id` | Teacher | Delete exam |
| POST | `/exams/:id/submit` | Student | Submit answers |
| GET | `/exams/teacher/stats` | Teacher | Dashboard analytics |

Create exam body:

```json
{
  "title": "Data Structures Mid Term",
  "subject": "Computer Science",
  "topic": "Data Structures",
  "difficulty": "Medium",
  "durationMinutes": 30,
  "totalMarks": 10,
  "startTime": "2026-05-08T10:00:00.000Z",
  "endTime": "2026-05-15T10:00:00.000Z",
  "status": "published",
  "questions": [
    {
      "text": "What is a Stack?",
      "type": "MCQ",
      "options": ["FIFO structure", "LIFO structure", "Tree structure", "Graph structure"],
      "correctAnswer": "LIFO structure",
      "marks": 2
    }
  ]
}
```

Submit body:

```json
{
  "answers": {
    "questionObjectId": "LIFO structure"
  },
  "warnings": 1,
  "autoSubmitted": false
}
```

## AI Paper Generation APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/ai/sample-paper` | Public | Returns the sample generated paper |
| POST | `/ai/generate-paper` | Teacher | Generates a question paper |

Body:

```json
{
  "topic": "Data Structures",
  "difficulty": "Medium",
  "count": 5,
  "questionType": "MCQ",
  "marks": 2
}
```

## Result APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/results/me` | Student | Student exam history |
| GET | `/results/exam/:examId` | Teacher | Results for an exam |
| GET | `/results/exam/:examId/export` | Teacher | Export-ready JSON rows |

## Proctoring APIs

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/proctoring/logs` | Student | Create suspicious activity log |
| GET | `/proctoring/logs/:examId` | Teacher | View exam logs |

Log body:

```json
{
  "examId": "examObjectId",
  "eventType": "TAB_SWITCH",
  "message": "Student switched tabs",
  "severity": "medium",
  "warningCount": 1
}
```

## Socket.io Events

| Event | Direction | Description |
| --- | --- | --- |
| `join-exam-monitor` | Teacher client to server | Join an exam room |
| `leave-exam-monitor` | Teacher client to server | Leave an exam room |
| `proctoring-event` | Server to teacher client | Live suspicious activity log |
