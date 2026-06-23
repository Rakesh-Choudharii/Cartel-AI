# Cartel AI - Quick Setup Guide

## 🚀 Get Started in 10 Minutes

### Step 1: Clone & Install

```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Get a Qwen Model

Choose ONE option:

#### **Option A: Local with Ollama (Easiest)**
```bash
# Install Ollama from ollama.ai
# Then run:
ollama pull qwen2.5:7b
ollama serve
```

#### **Option B: LM Studio**
- Download from lmstudio.ai
- Load `Qwen2.5-7B-Instruct`
- Start Local Server

#### **Option C: Cloud (HuggingFace)**
```bash
# Get API key from huggingface.co
# Keep it for .env setup
```

### Step 3: Setup Supabase

1. Go to supabase.com → Create new project
2. Get your credentials:
   - Project URL (SUPABASE_URL)
   - Service Role Key (SUPABASE_SERVICE_ROLE_KEY)
   - Anon Key (SUPABASE_ANON_KEY)

3. Run migrations:
   - Copy `supabase/migrations/001_initial_schema.sql`
   - Paste in Supabase SQL Editor
   - Run the query

4. Create storage bucket:
   - Go to Storage → Create new bucket
   - Name it: `documents`
   - Set to public (or private with RLS)

### Step 4: Environment Setup

Create `backend/.env`:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

SUPABASE_URL=your-url-here
SUPABASE_SERVICE_ROLE_KEY=your-key-here
SUPABASE_ANON_KEY=your-anon-key-here

# For Ollama (LOCAL):
USE_OLLAMA=true
OLLAMA_API_URL=http://localhost:11434/api
OLLAMA_MODEL=qwen2.5:7b

# OR For LM Studio (LOCAL):
QWEN_API_URL=http://localhost:8000/v1
QWEN_API_KEY=not-needed

# OR For HuggingFace (CLOUD):
QWEN_API_URL=https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct
QWEN_API_KEY=hf_your_api_key_here

RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=60000
```

### Step 5: Start the App

```bash
# From root folder, run both frontend and backend:
npm run dev:all

# Or separately:
# Terminal 1: npm run dev
# Terminal 2: cd backend && npm run dev
```

### Step 6: Test It!

1. Open http://localhost:5173
2. Sign up with email/password
3. Go to Chat page
4. Type a message
5. See "Cartel AI Free" respond!

## 📱 What You Can Do

✅ **Chat** - Talk to Cartel AI Free (powered by Qwen 3 4B)
✅ **Upload Documents** - Ask questions about PDFs, Word docs, txt files
✅ **Research** - Web search with summaries
✅ **Agents** - Use specialized agents (Research, Coding, Creative, Planning, Automation)
✅ **Settings** - Configure profile, theme, model preferences

## 🔧 Troubleshooting

### "AI model not responding"
- Check Ollama/LM Studio is running
- Verify QWEN_API_URL is correct
- Check console for error messages

### "Supabase connection failed"
- Verify SUPABASE_URL and keys are correct
- Check internet connection
- Test Supabase project is active

### "File upload fails"
- Ensure storage bucket "documents" exists
- Check file is < 10MB
- Supported: PDF, DOCX, TXT

## 📊 Model Display

**What Users See:**
```
Active Model: Cartel AI Free ✓
```

**What Backend Uses:**
```
Qwen 3 4B Instruct → Ollama/LM Studio/Cloud API
```

The model name is completely hidden from users. You can swap models without UI changes!

## 🎯 Next Steps

1. Customize system prompts in `supabase/migrations/001_initial_schema.sql`
2. Add more agents by inserting into `agents` table
3. Deploy frontend to Vercel/Netlify
4. Deploy backend to Railway/Render
5. Set up custom domain

## 📚 Full Documentation

See `IMPLEMENTATION_GUIDE.md` for:
- Detailed architecture
- API endpoint reference
- Production deployment
- Advanced configuration

## 🆘 Need Help?

- **Qwen Model**: huggingface.co/Qwen
- **Ollama**: ollama.ai
- **Supabase**: supabase.com/docs
- **Fastify**: fastify.dev
- **React**: react.dev

---

**You're all set!** 🎉 Your Cartel AI instance is ready to go.
