# Voice-Enabled Task Tracker

A full-stack task management application with intelligent voice input capabilities. Users can create tasks by speaking naturally, and the system automatically extracts task details using AI.

## Features

- ✅ **Voice Input**: Create tasks using natural language voice commands
- 📋 **Kanban Board**: Drag-and-drop task management with To Do, In Progress, and Done columns
- 📝 **List View**: Alternative view for task management
- 🔍 **Filter & Search**: Filter by status, priority, or search by keywords
- ✏️ **Full CRUD**: Create, read, update, and delete tasks
- 🎯 **Smart Parsing**: AI-powered extraction of title, priority, due date from voice input
- 📅 **Date Parsing**: Handles relative dates (tomorrow, next Monday) and absolute dates

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Drag & Drop**: @hello-pangea/dnd
- **Icons**: lucide-react
- **Date Handling**: date-fns
- **HTTP Client**: Axios

### Backend
- **Framework**: Node.js with Express
- **Database**: Firebase Firestore
- **AI/NLP**: OpenRouter (Mistral 7B Instruct)
- **Date Parsing**: chrono-node
- **Security**: Helmet, CORS
- **Logging**: Morgan

## Prerequisites

- Node.js v18+
- Firebase Project (Service Account Key)
- OpenRouter API Key
- Modern browser with Web Speech API support (Chrome, Edge)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd voice-task-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in the `backend` directory:

```env
PORT=8000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
OPENROUTER_API_KEY=your_openrouter_api_key
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:8000/api
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:8000`

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:8000/api
```

### Endpoints

#### Get All Tasks
```http
GET /tasks
Query Parameters:
  - status (optional): Filter by status (To Do, In Progress, Done)
  - priority (optional): Filter by priority (Low, Medium, High, Urgent)
  - search (optional): Search in title and description

Response: 200 OK
[
  {
    "id": "task_id_123",
    "title": "Review PR",
    "description": "Review authentication module PR",
    "status": "To Do",
    "priority": "High",
    "dueDate": "2024-12-15T18:00:00.000Z",
    "createdAt": "2024-12-04T10:30:00.000Z",
    "updatedAt": "2024-12-04T10:30:00.000Z"
  }
]
```

#### Create Task
```http
POST /tasks
Body:
{
  "title": "Task title",
  "description": "Task description",
  "status": "To Do",
  "priority": "Medium",
  "dueDate": "2024-12-15"
}

Response: 201 Created
```

#### Update Task
```http
PUT /tasks/:id
Body: (any fields to update)
{
  "status": "In Progress",
  "priority": "High"
}

Response: 200 OK
```

#### Delete Task
```http
DELETE /tasks/:id

Response: 200 OK
```

#### Parse Voice Input
```http
POST /tasks/parse-voice
Body:
{
  "transcript": "Create a high priority task to review the pull request by tomorrow evening"
}

Response: 200 OK
{
  "transcript": "Create a high priority task...",
  "title": "Review the pull request",
  "description": "",
  "priority": "High",
  "status": "To Do",
  "dueDate": "2024-12-05T18:00:00.000Z"
}
```

## Decisions & Assumptions

### Design Decisions
- **Firebase Firestore**: Chosen for real-time capabilities and ease of setup, replacing MongoDB.
- **OpenRouter (Mistral 7B)**: Used as a cost-effective and performant alternative to OpenAI GPT-3.5/4.
- **In-Memory Sorting**: Implemented sorting in the application layer to avoid complex Firestore composite index requirements during development.
- **Modern UI**: Adopted a Linear/Notion-inspired aesthetic with Tailwind CSS for a professional look.

### Assumptions
- **Single User**: The application currently assumes a single-user environment (no authentication).
- **Email Configuration**: Email sending/receiving is not currently implemented in this version.
- **Browser Support**: Voice input relies on the Web Speech API, primarily supported in Chrome and Edge.

## AI Tools Usage

### Tools Used
- **Antigravity (Agentic AI)**: Used for full-stack development, refactoring, debugging, and UI design.

### What They Helped With
- **Refactoring**: Migrated from `react-beautiful-dnd` to `@hello-pangea/dnd` to resolve strict mode issues.
- **Debugging**: Fixed race conditions in voice recording, resolved CORS issues, and fixed port conflicts.
- **UI Design**: Designed and implemented the modern UI overhaul, including the voice input bottom sheet and animations.
- **Backend Hardening**: Implemented security best practices (Helmet, CORS restriction) and logging.

### Key Prompts/Approaches
- "Modern UI Redesign similar to Linear or Notion"
- "Fix race condition in voice input processing"
- "Make frontend and backend production ready"

### What I Learned
- **Agentic Workflow**: Using an AI agent to manage tasks, plan implementation, and verify changes significantly speeds up development.
- **Modern CSS**: Leveraging Tailwind for complex animations (waveforms, slide-ups) is efficient.
- **Cross-Origin Issues**: Proper CORS and port configuration is critical for local development with separate frontend/backend services.

## License

MIT

## Contact

For questions or issues, please open a GitHub issue.
