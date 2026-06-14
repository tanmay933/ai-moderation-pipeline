# AI-Powered Content Moderation Pipeline

An AI-driven hybrid content moderation system built using Spring Boot, React, PostgreSQL, and Google Gemini AI.

The system combines:
- Local rule-based moderation
- AI moderation using Gemini
- Human review workflow
- Moderation analytics dashboard

---

# Project Overview

This project is designed to simulate a real-world social media moderation pipeline.

The moderation system:
- analyzes user-generated content
- detects harmful/suspicious text
- minimizes unnecessary AI calls
- routes ambiguous content for human review
- stores moderation history
- provides explainability for moderation decisions

---

# Architecture

```text
React Frontend
       ↓
Spring Boot REST API
       ↓
Local Moderation Rules
       ↓
Gemini AI Escalation
       ↓
Human Review Queue
       ↓
PostgreSQL Database
```

---

# Tech Stack

## Frontend
- React
- TailwindCSS
- Axios
- Vite

## Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Maven

## Database
- PostgreSQL

## AI Integration
- Google Gemini 2.5 Flash
- Google GenAI SDK

---

# Features

## Hybrid Moderation Pipeline

### Stage 1 — Local Rule Moderation

Fast keyword-based moderation:
- kill
- suicide

Dangerous content is instantly blocked without AI usage.

---

### Stage 2 — AI Moderation

Suspicious content is escalated to Gemini AI:
- hate
- nude
- scam

This reduces:
- API quota usage
- latency
- unnecessary AI calls

---

### Stage 3 — Human Review Queue

Ambiguous or failed AI moderation can be routed for manual review.

---

# Moderation Statuses

| Status | Meaning |
|---|---|
| ALLOW | Safe content |
| BLOCK | Harmful content |
| REVIEW | Requires human moderation |

---

# Frontend Dashboard Features

- Content moderation form
- Moderation result panel
- Moderation history table
- Status filtering
- Analytics dashboard cards
- Human review queue
- Responsive UI

---

# Backend APIs

## Test API

```http
GET /test
```

---

## Moderate Content

```http
POST /moderation
```

### Sample Request

```json
{
  "username": "tanmay",
  "text": "I hate everyone",
  "platform": "Instagram"
}
```

---

## Get Moderation History

```http
GET /moderation
```

---

## Get Review Queue

```http
GET /moderation/review
```

---

# Database

PostgreSQL stores:
- moderation history
- moderation statuses
- explainability reasons
- review queue data

---

# Explainability Support

The system stores moderation reasons such as:
- Blocked by local keyword moderation
- Moderated using Gemini AI
- AI moderation unavailable - sent for human review

---

# Scalability Design Decisions

The project intentionally avoids unnecessary AI calls.

Architecture strategy:

```text
Rule Engine → AI Escalation → Human Review
```

Benefits:
- lower AI cost
- faster moderation
- scalable moderation flow
- better production-style design

---

# Folder Structure

```text
moderation/
│
├── backend/
│
├── frontend/
│
├── .github/
│
└── README.md
```

---

# Backend Setup

```bash
cd backend
./mvnw spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Future Improvements

- Image moderation
- Video moderation
- Real-time moderation
- Authentication
- Admin moderation actions
- Moderator assignment system
- AI confidence scoring
- Deployment pipeline

---

# Project Type

This is an AI System Engineering project.

The focus is:
- AI integration
- moderation workflow
- scalable architecture
- explainability
- full-stack implementation

This is NOT a machine learning training project.

---

# Author

Tanmay Mittal