import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Loader2, AlertCircle, Mail, Lock } from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import { useAuth } from '../contexts/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [validationError, setValidationError] = useState('')
  const { signIn, signInWithGoogle, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/app'

  // Auto-redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true })
    }
  }, [user, navigate, from])

  const validateForm = () => {
    setValidationError('')
    
    if (!email.trim()) {
      setValidationError('Email is required')
      return false
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError('Please enter a valid email address')
      return false
    }
    
    if (!password) {
      setValidationError('Password is required')
      return false
    }
    
    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters')
      return false
    }
    
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setError('')
    setLoading(true)
    
    try {
      const { error: err } = await signIn(email, password)
      
      if (err) {
        // Provide user-friendly error messages
        if (err.includes('Invalid login credentials') || err.includes('invalid')) {
          setError('Invalid email or password. Please try again.')
        } else if (err.includes('too many')) {
          setError('Too many login attempts. Please try again later.')
        } else {
          setError(err)
        }
        setLoading(false)
        return
      }
      
      // Success - redirect will happen via useEffect
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setValidationError('')
    setGoogleLoading(true)
    
    try {
      const { error: err } = await signInWithGoogle()
      
      if (err) {
        if (err.includes('popup_closed')) {
          setError('Google sign-in window was closed. Please try again.')
        } else if (err.includes('mismatch')) {
          setError('Please configure Google OAuth in Supabase settings')
        } else {
          setError(err)
        }
      }
      // Success will trigger redirect via useEffect
      setGoogleLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed')
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cartel-black relative flex items-center justify-center p-6">
      <GlobeBackground intensity={0.7} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Logo size="md" showGlow className="mx-auto mb-4" />
          <h1 className="text-3xl font-bold chrome-text">Welcome Back</h1>
          <p className="text-sm text-cartel-silver mt-2">Sign in to your intelligence network</p>
        </div>

        <GlassPanel className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error Messages */}
            {(error || validationError) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-3"
              >
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error || validationError}</p>
              </motion.div>
            )}

            {/* Email Input */}
            <div>
              <label className="text-xs font-medium text-cartel-silver mb-2 block uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-cartel-silver/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setValidationError('')
                  }}
                  className="input-field pl-10 bg-white/[0.03] border border-white/10 focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all"
                  placeholder="operator@cartel.ai"
                  disabled={loading || googleLoading}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-cartel-silver uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-cartel-silver/50" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setValidationError('')
                  }}
                  className="input-field pl-10 bg-white/[0.03] border border-white/10 focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all"
                  placeholder="••••••••"
                  disabled={loading || googleLoading}
                  required
                />
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading || googleLoading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/[0.06]" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-transparent text-cartel-silver">or continue with</span>
            </div>
          </div>

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogle}
            disabled={loading || googleLoading}
            className="btn-secondary w-full text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {googleLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Connecting to Google...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="currentColor"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="currentColor"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-xs text-cartel-silver mt-6">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
              Create one
            </Link>
          </p>
        </GlassPanel>

        {/* Back to Home Link */}
        <p className="text-center mt-6">
          <Link
            to="/"
            className="text-xs text-cartel-silver hover:text-white transition-colors flex items-center justify-center gap-1"
          >
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
