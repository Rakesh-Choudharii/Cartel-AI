# Cartel AI - Authentication Setup Guide

## Overview

Your authentication system is now fully configured with:
- ✅ Email/Password login (via Supabase)
- ✅ Google OAuth integration
- ✅ Password reset functionality
- ✅ Protected routes
- ✅ Session persistence
- ✅ Full form validation

## 📋 Step 1: Frontend Environment Variables

Create a `.env.local` file in the project root (same level as `package.json`):

```env
# Copy from your Supabase project settings
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key

# Optional: Backend API URL (defaults to localhost:3001)
VITE_API_URL=http://localhost:3001

# Optional: Debug mode
VITE_DEBUG=false
```

### Where to find these values:

1. **VITE_SUPABASE_URL**:
   - Go to supabase.com → Your Project → Settings → API
   - Copy "Project URL"

2. **VITE_SUPABASE_ANON_KEY**:
   - Same page → Copy "anon public" key
   - **NOT** the service role key

### Template file:
See `.env.local.example` in project root for a reference

---

## 🔐 Step 2: Configure Google OAuth in Supabase

### 2.1 Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (or use existing)
3. Enable "Google+ API"
4. Go to "Credentials" → Create OAuth 2.0 Client ID
   - Application type: Web application
   - Name: "Cartel AI Frontend"
   - Authorized redirect URIs: Add these URLs:
     ```
     http://localhost:5173/
     http://localhost:5173/auth/callback
     https://your-domain.com/
     https://your-domain.com/auth/callback
     ```
   - Copy: **Client ID** and **Client Secret**

### 2.2 Configure in Supabase

1. Go to supabase.com → Your Project → Authentication → Providers
2. Find "Google" and click it
3. Enable the toggle
4. Paste your Google **Client ID** and **Client Secret**
5. Under "Authorized redirect URLs", add:
   ```
   http://localhost:5173/auth/callback
   https://your-domain.com/auth/callback
   ```
6. Save

---

## 🧪 Step 3: Test Authentication

### 3.1 Start the Application

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`

### 3.2 Test Email/Password Login

1. Open http://localhost:5173
2. Click "Get Started" → "Sign Up"
3. Fill in:
   - Display Name: "Test User"
   - Email: "test@example.com"
   - Password: "password123"
   - Confirm: "password123"
4. Click "Create Account"
5. You should see success message
6. Log in with the same credentials

### 3.3 Test Google Login

1. Go to Login page
2. Click "Continue with Google"
3. Select your Google account
4. You should be redirected to dashboard
5. Check if profile shows your Google email

### 3.4 Test Password Reset

1. Go to Login page
2. Click "Forgot password?"
3. Enter your email
4. You should see "Check your email" message
5. Check your email for reset link (or spam folder)
6. Click reset link
7. Create new password

### 3.5 Test Protected Routes

1. Sign out (profile menu → Sign Out)
2. Try accessing http://localhost:5173/app
3. You should be redirected to login
4. Sign in again
5. You should access the dashboard

---

## 🔗 Authentication Flow

```
User Action → React Component → AuthContext → Supabase
   ↓
   Sign Up/Login
   ↓
   AuthContext verifies with Supabase
   ↓
   Session stored in browser
   ↓
   User redirected to /app
   ↓
   ProtectedRoute checks session
   ↓
   Dashboard loaded
```

---

## 📱 Key Features Implemented

### 1. **Form Validation**
- Email format validation
- Password minimum length (6 chars)
- Password confirmation matching
- Real-time error clearing on input change

### 2. **Error Handling**
- User-friendly error messages
- Specific error types handled differently
- Too many attempts detection
- Invalid credentials feedback

### 3. **Loading States**
- Disabled form inputs during submission
- Loading spinners on buttons
- Prevents duplicate submissions

### 4. **User Experience**
- Auto-redirect if already logged in
- Session persistence (survives page refresh)
- Success animations
- Smooth page transitions
- Google icon in button
- Icons for email/password fields

### 5. **Security**
- JWT tokens (handled by Supabase)
- Row-level security on database
- Service role key never exposed to frontend
- Only anon key in .env.local
- HTTPS in production

---

## 🛠️ Component Structure

### AuthContext (`src/contexts/AuthContext.tsx`)
```typescript
{
  user: User | null,          // Currently logged in user
  session: Session | null,    // Active session
  loading: boolean,           // Auth state loading
  signIn: (email, password),  // Email login
  signUp: (email, password),  // Registration
  signInWithGoogle: (),       // OAuth login
  signOut: (),                // Logout
  resetPassword: (email)      // Password reset
}
```

### Pages
- **LoginPage** - Email/password login with Google OAuth
- **SignupPage** - User registration with email verification
- **ForgotPasswordPage** - Password reset flow
- **ProtectedRoute** - Route guard for authenticated pages

---

## 🐛 Troubleshooting

### "SUPABASE environment variables not configured"

**Issue**: .env.local file missing or incorrect

**Solution**:
```bash
# Create .env.local
VITE_SUPABASE_URL=https://...
VITE_SUPABASE_ANON_KEY=eyJ...
```

### "Google sign-in window won't open"

**Possible causes**:
1. Google OAuth not configured in Supabase
2. Redirect URI not added to Google Console
3. Browser blocking popups

**Solutions**:
- Check Supabase Authentication → Google provider
- Add redirect URIs to Google Cloud Console
- Allow popups for localhost:5173

### "Email verification required but not received"

**Causes**: Email unverified or in spam

**Solutions**:
- Check spam/promotions folder
- Resend verification email from Supabase dashboard
- Check database user_settings table

### "Can't sign in after signup"

**Possible causes**:
1. Email not verified (if required)
2. Wrong password
3. Account doesn't exist

**Solutions**:
- Check Supabase email confirmations
- Verify database has user in `auth.users`
- Try password reset

### "Google button shows but doesn't work"

**Causes**:
1. Google provider not enabled
2. Client ID invalid
3. Redirect URI mismatch

**Solutions**:
1. Go to Supabase → Authentication → Google
2. Verify toggle is ON
3. Check Client ID and Secret
4. Verify redirect URLs

---

## 📊 Testing Checklist

- [ ] Create account with email/password
- [ ] Login with email/password
- [ ] Logout
- [ ] Protected routes redirect to login
- [ ] Google sign-up works
- [ ] Google sign-in works
- [ ] Password reset email received
- [ ] Session persists on page refresh
- [ ] Form validation works (try empty fields)
- [ ] Error messages display correctly
- [ ] Loading spinners show during submit
- [ ] Buttons disabled during loading
- [ ] Can't access /app without login

---

## 🚀 Production Setup

### Environment Variables (Production)

```env
VITE_SUPABASE_URL=https://your-prod-project.supabase.co
VITE_SUPABASE_ANON_KEY=prod-anon-key
VITE_API_URL=https://api.your-domain.com
```

### Google OAuth (Production)

1. Add production redirect URIs to Google Console:
   ```
   https://your-domain.com/
   https://your-domain.com/auth/callback
   ```

2. Add same URLs to Supabase settings

3. Use separate Google Project credentials

### Supabase (Production)

1. Create new Supabase project for production
2. Run all migrations
3. Update GitHub to use production keys
4. Enable required auth providers

---

## 🔄 Session Management

### Browser Storage
- Session stored in localStorage
- Auto-refreshes tokens
- Survives page refresh

### Token Refresh
- Automatic via Supabase
- Invalid tokens rejected
- User redirected to login

### Logout
- Clears localStorage
- Clears session
- Redirects to home

---

## 📞 Support

For issues with:
- **Supabase Auth**: [Supabase Docs](https://supabase.com/docs/guides/auth)
- **Google OAuth**: [Google Cloud Docs](https://cloud.google.com/docs)
- **Frontend Auth**: Check `src/contexts/AuthContext.tsx`
- **Protected Routes**: Check `src/components/ProtectedRoute.tsx`

---

## ✅ What's Ready

✓ Email/password authentication
✓ Google OAuth 2.0
✓ Password reset functionality
✓ Form validation
✓ Error handling
✓ Session persistence
✓ Protected routes
✓ Loading states
✓ User experience polish

**Your authentication system is production-ready!** 🚀
