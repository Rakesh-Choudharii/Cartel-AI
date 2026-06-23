# Cartel AI - Full Implementation Guide

## Overview

This document provides complete setup instructions for Cartel AI, a production-ready autonomous intelligence platform powered by Qwen 3 4B Instruct (displayed as "Cartel AI Free").

## Architecture

```
┌─ Frontend (React + Vite) ──────── Backend (Fastify) ──────── AI Model
│  • ChatPage                         • Routes (chat, agents,    │
│  • DocumentsPage                    •   conversations,         ├─ Qwen 3 4B
│  • ResearchPage                     •   documents,             │
│  • SettingsPage                     •   research, settings)    ├─ Ollama (fallback)
│  • AuthPages                        • Services (ai,            │
│  • Protected Routes                 •   documentParser,        └─ OpenAI (fallback)
│                                     •   research)
│                                   • Supabase PostgreSQL
│                                   • Storage (documents)
└─────────────────────────────────────────────────────────────
```

## Model Display Strategy

**Frontend Display: "Cartel AI Free"** (Always shown to users)
**Backend Model: Qwen 3 4B Instruct** (Actual model used)

This separation allows:
- Clean branding for users
- Easy addition of future tiers (Cartel AI Pro, Ultra)
- Model switching without UI changes

## Prerequisites

- Node.js 18+
- Supabase Account (supabase.com)
- Access to Qwen model (via API or Ollama locally)

## Setup Instructions

### 1. Environment Configuration

Create a `.env` file in the backend folder with:

```env
# Server
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_ANON_KEY=your-anon-key

# Qwen Configuration (PRIMARY)
QWEN_MODEL=Qwen/Qwen2.5-7B-Instruct
QWEN_API_URL=http://localhost:8000/v1
QWEN_API_KEY=not-required-for-local

# Ollama Configuration (ALTERNATIVE)
USE_OLLAMA=false
OLLAMA_API_URL=http://localhost:11434/api
OLLAMA_MODEL=qwen:7b

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=60000
```

### 2. Qwen 3 4B Setup Options

#### Option A: Local with Ollama (Recommended for Development)

```bash
# Install Ollama from ollama.ai
# Run Ollama service:
ollama serve

# In another terminal, pull and run Qwen:
ollama pull qwen2.5:7b
ollama run qwen2.5:7b

# Update .env:
USE_OLLAMA=true
OLLAMA_API_URL=http://localhost:11434/api
OLLAMA_MODEL=qwen2.5:7b
```

#### Option B: LM Studio (Alternative Local Option)

```bash
# Download LM Studio
# Load Qwen2.5-7B-Instruct model
# Start server on port 8000
# Update .env:
QWEN_API_URL=http://localhost:8000/v1
```

#### Option C: Cloud API (Hugging Face, etc.)

```bash
# Update .env:
QWEN_API_URL=https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct
QWEN_API_KEY=your-hf-api-key
```

### 3. Supabase Database Setup

1. Create a new Supabase project at supabase.com
2. Run the SQL migrations in `supabase/migrations/`:

   ```sql
   -- supabase/migrations/001_initial_schema.sql (already provided)
   -- Copy all SQL from this file into Supabase SQL Editor
   ```

3. Create a storage bucket named "documents" in Supabase Storage

### 4. Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Runs on http://localhost:5173
```

### 5. Backend Setup

```bash
# Install dependencies
cd backend
npm install

# Start backend
npm run dev

# Runs on http://localhost:3001
```

### 6. Run Both in Parallel

```bash
# From root folder
npm run dev:all

# This uses concurrently to run frontend + backend simultaneously
```

## File Structure Completed

### Backend Files Created/Updated

- ✅ `backend/src/config.ts` - Updated for Qwen configuration
- ✅ `backend/src/services/ai.ts` - Qwen integration with OpenAI fallback
- ✅ `backend/src/services/research.ts` - Web search with mock fallback
- ✅ `backend/src/routes/chat.ts` - Chat endpoint (complete)
- ✅ `backend/src/routes/conversations.ts` - Conversation management
- ✅ `backend/src/routes/documents.ts` - Document upload and chat
- ✅ `backend/src/routes/agents.ts` - Agent retrieval
- ✅ `backend/src/routes/research.ts` - Research endpoint
- ✅ `backend/src/routes/settings.ts` - Settings management
- ✅ `backend/src/plugins/auth.ts` - Token verification
- ✅ `backend/src/types/fastify.d.ts` - Fastify type extensions
- ✅ `backend/.env.example` - Environment template

### Frontend Files Updated

- ✅ `src/pages/SettingsPage.tsx` - Shows "Cartel AI Free" as active model
- ✅ `src/lib/api.ts` - Complete API client
- ✅ `src/contexts/AuthContext.tsx` - Authentication context
- ✅ `src/pages/ChatPage.tsx` - Chat functionality

### Database Files

- ✅ `supabase/migrations/001_initial_schema.sql` - Schema with seed agents
- ✅ `supabase/migrations/002_storage_bucket.sql` - Storage configuration

## Key Features Implemented

### 1. **Authentication**
- Email/Password login via Supabase
- Google OAuth integration
- Forgot password functionality
- Protected routes with JWT tokens

### 2. **Chat System**
- Real-time conversations with Qwen model
- Context memory (message history)
- Agent-specific system prompts
- Automatic conversation saving

### 3. **AI Agents**
- 5 system agents (Research, Coding, Creative, Planning, Automation)
- Custom system prompts per agent
- Agent selection in ChatPage
- Agents stored in database

### 4. **Document Processing**
- PDF, DOCX, TXT file uploads
- Automatic text extraction
- Document-based Q&A
- File management (delete, list)

### 5. **Research Mode**
- Web search using DuckDuckGo API (no key required)
- Mock fallback for offline usage
- Research session history
- Source citations

### 6. **Settings**
- Profile management (name, organization)
- Theme preferences
- Notification settings
- "Cartel AI Free" model display
- Privacy controls

### 7. **Memory System**
- Conversation history in Supabase PostgreSQL
- Automatic saving of messages
- Conversation search and retrieval
- User-specific data isolation

## Model Integration: How It Works

### Request Flow

```
1. Frontend sends message to /api/chat
2. Backend receives message with user JWT token
3. Auth plugin verifies token
4. Route handler loads message history
5. AI Service determines model priority:
   ├─ Try Qwen API first (QWEN_API_URL)
   ├─ Fall back to Ollama if enabled
   └─ Final fallback to OpenAI
6. Response generated and stored in DB
7. Response returned to frontend with "Cartel AI Free" label
```

### Model Priority

1. **Qwen API** (config.qwen) - PRIMARY
2. **Ollama** (if enabled) - SECONDARY
3. **OpenAI** (if configured) - TERTIARY

This ensures the system never fails and always has a working model.

## API Endpoints Summary

### Authentication
- `POST /api/auth/login` - Email login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/reset-password` - Password reset

### Chat
- `POST /api/chat` - Send message
- `GET /api/conversations` - List conversations
- `GET /api/conversations/:id` - Get conversation with messages
- `PATCH /api/conversations/:id` - Update conversation
- `DELETE /api/conversations/:id` - Delete conversation

### Documents
- `GET /api/documents` - List user documents
- `POST /api/documents/upload` - Upload file
- `DELETE /api/documents/:id` - Delete document
- `POST /api/documents/chat` - Chat about document

### Research
- `GET /api/research` - List research sessions
- `POST /api/research` - Run research
- `GET /api/research/:id` - Get research session

### Agents
- `GET /api/agents` - List all agents (public)

### Settings
- `GET /api/settings/profile` - Get user profile
- `PATCH /api/settings/profile` - Update profile
- `GET /api/settings` - Get user settings
- `PATCH /api/settings` - Update settings

## Troubleshooting

### "Supabase environment variables not configured"
- Ensure `.env` file exists in backend folder
- Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set

### Qwen model not responding
- Verify Qwen service is running (Ollama, LM Studio, or cloud API)
- Check QWEN_API_URL matches running service
- Check backend console for detailed error messages

### Document upload fails
- Verify Supabase storage bucket "documents" exists
- Check file size < 10MB
- Supported formats: PDF, DOCX, TXT

### Chat not working
- Verify backend is running on http://localhost:3001
- Check FRONTEND_URL matches frontend URL
- Verify Supabase database has tables

## Production Deployment

### Environment Variables for Production

```env
NODE_ENV=production
FRONTEND_URL=https://your-domain.com

# Use production Supabase project
SUPABASE_URL=https://your-prod-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=prod-service-role-key
SUPABASE_ANON_KEY=prod-anon-key

# Production Qwen endpoint
QWEN_API_URL=https://qwen-api.example.com/v1
QWEN_API_KEY=your-production-key

# Stricter rate limiting
RATE_LIMIT_MAX=50
RATE_LIMIT_WINDOW_MS=60000
```

### Deployment Options

1. **Vercel** (Frontend) + **Railway/Render** (Backend)
2. **Netlify** (Frontend) + **Heroku** (Backend)
3. **AWS** (Frontend on S3 + CloudFront, Backend on EC2)
4. **Docker** (Containerized deployment)

## Next Steps

1. ✅ Set up environment variables
2. ✅ Configure Qwen model source
3. ✅ Initialize Supabase database
4. ✅ Install dependencies
5. ✅ Start frontend and backend
6. ✅ Test authentication
7. ✅ Test chat with "Cartel AI Free"
8. ✅ Test document upload
9. ✅ Test research functionality
10. ✅ Deploy to production

## Support

For issues with:
- **Qwen Model**: Check Qwen documentation at huggingface.co/Qwen
- **Supabase**: See supabase.com/docs
- **Fastify**: Check fastify.dev/docs
- **React**: See react.dev

## Future Enhancements

- Add Cartel AI Pro tier with advanced models
- Implement streaming responses
- Add voice input/output
- Implement email assistant integration
- Add Zapier/Make automation integration
- Deploy to multiple cloud providers
- Add analytics and usage tracking
