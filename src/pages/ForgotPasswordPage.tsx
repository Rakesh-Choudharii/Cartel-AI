import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Loader2, Mail, AlertCircle, Check } from 'lucide-react'
import GlobeBackground from '../components/GlobeBackground'
import Logo from '../components/Logo'
import GlassPanel from '../components/GlassPanel'
import { useAuth } from '../contexts/AuthContext'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [validationError, setValidationError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const { resetPassword } = useAuth()

  const validateEmail = () => {
    setValidationError('')

    if (!email.trim()) {
      setValidationError('Email is required')
      return false
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setValidationError('Please enter a valid email address')
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail()) {
      return
    }

    setError('')
    setLoading(true)

    try {
      const { error: err } = await resetPassword(email)

      if (err) {
        // User-friendly error messages
        if (err.includes('too many')) {
          setError('Too many reset requests. Please try again later.')
        } else if (err.includes('rate')) {
          setError('Please wait before requesting another reset.')
        } else {
          setError(err)
        }
        setLoading(false)
        return
      }

      setSuccess(true)
      setLoading(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
      setLoading(false)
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
          <h1 className="text-3xl font-bold chrome-text">Reset Password</h1>
          <p className="text-sm text-cartel-silver mt-2">We&apos;ll send you a recovery link</p>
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
              <div className="text-lg font-semibold text-emerald-400 mb-2">Check Your Email</div>
              <p className="text-sm text-cartel-silver mb-1">
                If an account exists for <span className="font-medium">{email}</span>, you&apos;ll receive a password reset link shortly.
              </p>
              <p className="text-xs text-cartel-silver/50 mt-3">
                Don&apos;t see it? Check your spam folder.
              </p>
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
                    disabled={loading}
                    required
                  />
                </div>
                <p className="text-xs text-cartel-silver/50 mt-1">
                  We&apos;ll send a reset link to this address
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                  </>
                )}
              </button>

              {/* Info Box */}
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-blue-300">
                  💡 Reset links expire after 24 hours. Check your email (including spam folder).
                </p>
              </div>
            </form>
          )}

          {/* Back to Sign In */}
          <p className="text-center text-xs text-cartel-silver mt-6">
            <Link
              to="/login"
              className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to sign in
            </Link>
          </p>
        </GlassPanel>
      </motion.div>
    </div>
  )
}
