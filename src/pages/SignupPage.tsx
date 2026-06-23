import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Loader2, AlertCircle, Check, Mail, Lock, User } from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import { useAuth } from '../contexts/AuthContext'

export default function SignupPage() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [validationError, setValidationError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const { signUp, signInWithGoogle, user } = useAuth()
  const navigate = useNavigate()

  // Auto-redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/app', { replace: true })
    }
  }, [user, navigate])

  const validateForm = () => {
    setValidationError('')

    if (!displayName.trim()) {
      setValidationError('Display name is required')
      return false
    }

    if (displayName.trim().length < 2) {
      setValidationError('Display name must be at least 2 characters')
      return false
    }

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

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match')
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
      const { error: err } = await signUp(email, password, displayName)
      
      if (err) {
        // User-friendly error messages
        if (err.includes('already registered') || err.includes('user already')) {
          setError('This email is already registered. Try signing in instead.')
        } else if (err.includes('password')) {
          setError('Password must meet security requirements (min 6 characters)')
        } else {
          setError(err)
        }
        setLoading(false)
        return
      }

      setSuccess(true)
      setLoading(false)
      // Auto-redirect after successful signup
      setTimeout(() => navigate('/app'), 2000)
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
      setGoogleLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-up failed')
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
          <h1 className="text-3xl font-bold chrome-text">Join Cartel AI</h1>
          <p className="text-sm text-cartel-silver mt-2">Create your intelligence network account</p>
        </div>

        <GlassPanel className="p-8">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="flex justify-center mb-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
              </motion.div>
              <div className="text-lg font-semibold text-emerald-400 mb-2">Account Created!</div>
              <p className="text-sm text-cartel-silver mb-4">
                Check your email to verify your account, then you'll be ready to go.
              </p>
              <p className="text-xs text-cartel-silver/50">Redirecting in a moment...</p>
            </motion.div>
          ) : (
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

              {/* Display Name Input */}
              <div>
                <label className="text-xs font-medium text-cartel-silver mb-2 block uppercase tracking-wider">
                  Display Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-cartel-silver/50" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value)
                      setValidationError('')
                    }}
                    className="input-field pl-10 bg-white/[0.03] border border-white/10 focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all"
                    placeholder="Cartel Operator"
                    disabled={loading || googleLoading}
                  />
                </div>
              </div>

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
                <label className="text-xs font-medium text-cartel-silver mb-2 block uppercase tracking-wider">
                  Password
                </label>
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
                    placeholder="Min. 6 characters"
                    minLength={6}
                    disabled={loading || googleLoading}
                    required
                  />
                </div>
                <p className="text-xs text-cartel-silver/50 mt-1">Minimum 6 characters</p>
              </div>

              {/* Confirm Password Input */}
              <div>
                <label className="text-xs font-medium text-cartel-silver mb-2 block uppercase tracking-wider">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-cartel-silver/50" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      setValidationError('')
                    }}
                    className="input-field pl-10 bg-white/[0.03] border border-white/10 focus:border-emerald-500/50 focus:bg-white/[0.05] transition-all"
                    placeholder="Confirm your password"
                    minLength={6}
                    disabled={loading || googleLoading}
                    required
                  />
                </div>
              </div>

              {/* Create Account Button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {!success && (
            <>
              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/[0.06]" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-3 bg-transparent text-cartel-silver">or continue with</span>
                </div>
              </div>

              {/* Google Sign Up Button */}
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
            </>
          )}

          <p className="text-center text-xs text-cartel-silver mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
              Sign in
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
