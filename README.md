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
- **Drag & Drop**: react-beautiful-dnd
- **Icons**: lucide-react
- **Date Handling**: date-fns
- **HTTP Client**: Axios

### Backend
- **Framework**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **AI/NLP**: OpenAI GPT-3.5 Turbo
- **Date Parsing**: chrono-node
- **Voice**: Web Speech API (browser-native)

## Prerequisites

- Node.js v18+ 
- MongoDB (local or Atlas)
- OpenAI API key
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
PORT=5000
MONGODB_URI=mongodb://localhost:27017/voice-task-tracker
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Start MongoDB

If using local MongoDB:
```bash
mongod
```

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:5000/api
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
    "_id": "65abc123...",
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
{
  "_id": "65abc123...",
  "title": "Task title",
  ...
}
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
{
  "_id": "65abc123...",
  "status": "In Progress",
  ...
}
```

#### Delete Task
```http
DELETE /tasks/:id

Response: 200 OK
{
  "message": "Task deleted successfully"
}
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

### Error Responses
```json
{
  "message": "Error description"
}
```

Common status codes: 400 (Bad Request), 404 (Not Found), 500 (Server Error)

## Usage

### Manual Task Creation
1. Click "Add Task" button
2. Fill in the form fields
3. Click "Create"

### Voice Task Creation
1. Click "Voice Input" button
2. Speak your task naturally, e.g.:
   - "Create a high priority task to review the authentication module PR by tomorrow evening"
   - "Remind me to send the project proposal to the client next Wednesday"
   - "Urgent task: Fix the production bug by end of day"
3. Click "Stop Recording"
4. Review the parsed fields in the preview modal
5. Edit if needed and click "Create Task"

### Supported Voice Patterns

**Priority Keywords**: urgent, critical, high priority, low priority, medium priority
**Date Patterns**: 
- Relative: tomorrow, next Monday, in 3 days, next week
- Absolute: December 15th, Jan 20, 15/12/2024
- Time: by evening, by 5 PM, end of day

## Design Decisions & Assumptions

### Architecture
- **Separation of Concerns**: Backend follows MVC pattern with controllers, services, models, and routes
- **State Management**: Chose Zustand over Redux for simplicity and smaller bundle size
- **Voice API**: Used browser-native Web Speech API instead of third-party services to reduce costs and dependencies
- **AI Provider**: OpenAI GPT-3.5 for cost-effectiveness and good performance on structured extraction tasks

### Database Schema
- Simple flat structure with no user associations (single-user assumption)
- Timestamps (createdAt, updatedAt) for tracking
- Enum validation for status and priority fields

### Voice Parsing Strategy
- Two-step process: Web Speech API for transcription + OpenAI for structured extraction
- Separate date parsing with chrono-node for better accuracy with natural language dates
- Low temperature (0.3) on OpenAI to ensure consistent JSON output

### Assumptions
- Single-user application (no authentication required as per spec)
- Web Speech API availability (requires Chrome/Edge)
- Users will review parsed tasks before saving
- MongoDB running locally or connection string provided
- OpenAI API key available for NLP parsing

### Known Limitations
- Voice input only works in Chrome and Edge browsers
- Requires active internet for OpenAI API calls
- Date parsing might be inaccurate for very complex relative dates
- No offline support
- No real-time collaboration features

## AI Tools Usage

### Tools Used
- **GitHub Copilot**: Code completion and boilerplate generation
- **ChatGPT/Claude**: Architecture planning and debugging assistance

### What They Helped With
- **Boilerplate Code**: Component structure, API routes, basic CRUD operations
- **Problem Solving**: Date parsing logic, voice recording implementation
- **Code Quality**: Error handling patterns, TypeScript-like prop validation
- **Documentation**: README structure and API documentation formatting

### Key Prompts/Approaches
1. "Create a React hook for Web Speech API integration"
2. "Design a MongoDB schema for task management with status workflow"
3. "Generate OpenAI prompt for extracting structured task data from natural language"
4. "Implement drag-and-drop with react-beautiful-dnd for Kanban board"

### What I Learned
- AI tools excel at generating standard patterns but need human oversight for domain logic
- Combining multiple APIs (Speech + OpenAI) requires careful error handling
- AI-generated code needs refactoring for production-ready state management
- Testing edge cases (empty transcripts, parsing failures) is still manual work

## Future Enhancements

- User authentication and multi-user support
- Task assignments and collaboration
- Recurring tasks
- Task tags and categories
- Calendar integration
- Email notifications
- Mobile app
- Offline support with PWA
- Voice commands for other operations (update, delete)

## License

MIT

## Contact

For questions or issues, please open a GitHub issue.
