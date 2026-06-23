# Cartel AI - Implementation Checklist

## ✅ Complete Project Setup Checklist

Use this checklist to ensure everything is properly set up before launching.

---

## Phase 1: Preparation (5 minutes)

- [ ] Clone/download Cartel AI repository
- [ ] Open project folder in VS Code
- [ ] Have Supabase account ready (supabase.com)
- [ ] Have model access ready (Ollama/LM Studio/Cloud API)

---

## Phase 2: Model Setup (15 minutes)

### Option A: Ollama (Recommended for Development)
- [ ] Download Ollama from ollama.ai
- [ ] Install Ollama
- [ ] Run `ollama serve` in terminal
- [ ] Open new terminal and run `ollama pull qwen2.5:7b`
- [ ] Wait for download to complete
- [ ] Run `ollama run qwen2.5:7b` to test
- [ ] Type a test message, verify it responds
- [ ] Press Ctrl+D to exit

### Option B: LM Studio
- [ ] Download LM Studio from lmstudio.ai
- [ ] Install LM Studio
- [ ] Open LM Studio
- [ ] Search for "Qwen2.5-7B-Instruct"
- [ ] Download the model
- [ ] Wait for download (may take 10+ minutes)
- [ ] Click "Start Server" button
- [ ] Verify server running on port 8000

### Option C: HuggingFace Cloud
- [ ] Visit huggingface.co
- [ ] Create account if needed
- [ ] Go to Settings → Access Tokens
- [ ] Create new token with "read" permission
- [ ] Copy token (you'll need it for .env)

---

## Phase 3: Supabase Setup (10 minutes)

- [ ] Open supabase.com
- [ ] Sign up or log in
- [ ] Click "New Project"
- [ ] Enter project name: "Cartel AI"
- [ ] Choose region closest to you
- [ ] Create database password (save it somewhere safe!)
- [ ] Wait for project to be created (2-3 minutes)
- [ ] Go to Settings → API tab
- [ ] Copy Project URL (SUPABASE_URL)
- [ ] Copy Service Role Key (SUPABASE_SERVICE_ROLE_KEY)
- [ ] Copy Anon Public Key (SUPABASE_ANON_KEY)
- [ ] Go to SQL Editor
- [ ] Create new query
- [ ] Copy entire content from `supabase/migrations/001_initial_schema.sql`
- [ ] Paste into SQL editor
- [ ] Click "Run" button
- [ ] Wait for migration to complete (should see ✓ success)
- [ ] Go to Storage tab
- [ ] Click "Create Bucket"
- [ ] Name: `documents`
- [ ] Click "Create"

---

## Phase 4: Environment Configuration (5 minutes)

- [ ] Open `backend/.env` file in VS Code
- [ ] If it doesn't exist, copy from `backend/.env.example`:
  ```bash
  cp backend/.env.example backend/.env
  ```

- [ ] Update these values:
  ```env
  SUPABASE_URL=paste-your-url-here
  SUPABASE_SERVICE_ROLE_KEY=paste-your-key-here
  SUPABASE_ANON_KEY=paste-your-anon-key-here
  ```

- [ ] Choose ONE model option below:

  **If using Ollama:**
  ```env
  USE_OLLAMA=true
  OLLAMA_API_URL=http://localhost:11434/api
  OLLAMA_MODEL=qwen2.5:7b
  ```

  **If using LM Studio:**
  ```env
  USE_OLLAMA=false
  QWEN_API_URL=http://localhost:8000/v1
  QWEN_API_KEY=not-needed
  ```

  **If using HuggingFace:**
  ```env
  QWEN_API_URL=https://api-inference.huggingface.co/models/Qwen/Qwen2.5-7B-Instruct
  QWEN_API_KEY=hf_paste_your_token_here
  ```

- [ ] Save the file (Ctrl+S)
- [ ] Verify no sensitive keys are exposed

---

## Phase 5: Installation (5 minutes)

- [ ] Open terminal in project root
- [ ] Install frontend dependencies:
  ```bash
  npm install
  ```
- [ ] Wait for installation to complete
- [ ] Install backend dependencies:
  ```bash
  cd backend
  npm install
  cd ..
  ```
- [ ] Wait for installation to complete

---

## Phase 6: Startup (2 minutes)

- [ ] Make sure model is running:
  - [ ] Ollama: `ollama serve` still running
  - [ ] LM Studio: "Start Server" clicked
  - [ ] Cloud: Internet connection active

- [ ] From project root, start both frontend and backend:
  ```bash
  npm run dev:all
  ```

- [ ] Wait for servers to start (takes 10-15 seconds)
- [ ] Look for messages like:
  - `Local:   http://localhost:5173/`
  - `Cartel AI API running on http://localhost:3001`

---

## Phase 7: Testing (5 minutes)

### Frontend Test
- [ ] Open browser
- [ ] Navigate to http://localhost:5173
- [ ] Should see Cartel AI landing page
- [ ] "Launch Workspace" button visible and large
- [ ] "View Demo" button NOT visible

### Authentication Test
- [ ] Click "Get Started" button
- [ ] Fill in email and password
- [ ] Click "Sign Up"
- [ ] Should show loading spinner
- [ ] Should redirect to dashboard
- [ ] Should see user menu with email

### Chat Test
- [ ] Click "Chat" in sidebar
- [ ] Type a test message: "Hello, who are you?"
- [ ] Click Send button
- [ ] Wait for response (might take 10-30 seconds first time)
- [ ] Should see response from "Cartel AI Free"
- [ ] Message history should be saved

### Settings Test
- [ ] Click "Settings" in sidebar
- [ ] Go to "AI Models" section
- [ ] Verify "Cartel AI Free" shows as active with green badge
- [ ] Verify description mentions "Qwen 3 4B Instruct"
- [ ] Verify other models show as not active

### Document Test
- [ ] Go to "Documents" page
- [ ] Click "Upload Document"
- [ ] Select a PDF, DOCX, or TXT file
- [ ] Wait for upload (shows loading spinner)
- [ ] File should appear in list
- [ ] Status should show "indexed" or "success"

### Research Test
- [ ] Go to "Research" page
- [ ] Type a query: "Latest AI trends 2024"
- [ ] Click Search
- [ ] Wait for results
- [ ] Should show sources with snippets
- [ ] Should show AI-generated summary

---

## Phase 8: Verification (2 minutes)

- [ ] Check browser console (F12) for errors:
  - [ ] No red errors
  - [ ] Warnings are OK
  - [ ] "[vite] connecting..." message is normal

- [ ] Check backend terminal for errors:
  - [ ] No red "ERROR" messages
  - [ ] "Cartel AI API running" message visible

- [ ] Test features again:
  - [ ] Chat works
  - [ ] Settings shows correct model
  - [ ] Documents upload works
  - [ ] Research works

---

## Phase 9: Optional - Model Switching (if curious)

Test model switching:
- [ ] Stop backend (Ctrl+C)
- [ ] Switch to different model in `.env` (e.g., try OpenAI if you have key)
- [ ] Restart backend: `cd backend && npm run dev`
- [ ] Test chat - should still work
- [ ] Check Settings - still shows "Cartel AI Free" ✓

---

## Common Issues & Solutions

### ❌ "Cannot find module 'dotenv'"
**Solution**: Run `npm install` in backend folder again

### ❌ "SUPABASE_URL not configured"
**Solution**: Check backend/.env file exists and has SUPABASE_URL set

### ❌ "Connection refused at localhost:11434"
**Solution**: Make sure Ollama is running with `ollama serve`

### ❌ "No AI response"
**Solution**: 
- Check model is running
- Check backend console for errors
- Check .env configuration is correct
- Try simpler message like "Hi"

### ❌ "File upload fails"
**Solution**:
- Check storage bucket "documents" exists in Supabase
- Check file is < 10MB
- Check file format is PDF/DOCX/TXT

### ❌ "Research returns no results"
**Solution**: This is normal - either offline or no internet. Mock data will be returned instead.

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✓ Landing page loads at http://localhost:5173
2. ✓ Can sign up and log in
3. ✓ Can send chat message and get response
4. ✓ Settings page shows "Cartel AI Free"
5. ✓ Can upload documents
6. ✓ Can run research queries
7. ✓ No errors in browser console
8. ✓ No errors in backend terminal

---

## 🎉 Ready to Deploy!

Once all tests pass:

1. Read `IMPLEMENTATION_GUIDE.md` for production deployment
2. Update environment variables for production
3. Deploy frontend to Vercel/Netlify
4. Deploy backend to Railway/Render
5. Point custom domain

---

## 📞 Still Having Issues?

1. Check the error message carefully
2. Look in `IMPLEMENTATION_GUIDE.md` troubleshooting section
3. Check browser console (F12 → Console tab)
4. Check backend terminal for error messages
5. Review your .env file configuration

---

## 🚀 Next Steps After Setup

1. Customize system prompts in agents table
2. Add your own agents
3. Set up email notifications
4. Configure rate limiting for production
5. Deploy to production
6. Add analytics tracking
7. Set up monitoring

---

**Good luck! Your Cartel AI instance is about to be amazing! 🚀**
