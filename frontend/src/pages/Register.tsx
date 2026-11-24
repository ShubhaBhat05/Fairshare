
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Wallet,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ArrowRight,
} from 'lucide-react'

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false) 
  const passwordHasSpecialChar = /[^A-Za-z0-9\s]/.test(password)
  const [isSubmitting, setIsSubmitting] = useState(false)
const passwordContainsName = name
  .trim()
  .toLowerCase()
  .split(/\s+/)
  .filter((part) => part.length >= 2)
  .some((part) => password.toLowerCase().includes(part))
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  if (password.length < 8) {
    alert('Password must be at least 8 characters long.')
    return
  }

  const nameParts = name
  .trim()
  .toLowerCase()
  .split(/\s+/)
  .filter((part) => part.length >= 2)

if (nameParts.some((part) => password.toLowerCase().includes(part))) {
  alert('Password must not contain any part of your name.')
  return
}
  if (password.toLowerCase().includes(name.trim().toLowerCase())) {
    alert('Password must not contain your name.')
    return
  }

  if (password !== confirmPassword) {
    alert('Passwords do not match.')
    return
  }

  setIsSubmitting(true)

setTimeout(() => {
  alert('Registration successful! Please sign in.')
  setIsSubmitting(false)
  navigate('/login')
}, 1000)
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <Wallet size={27} />
          </div>

          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            SplitSmart
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Split expenses. Settle smarter.
          </p>
        </div>

        {/* Registration Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-slate-900">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Start managing shared expenses with ease.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full name
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
                            </div>

              {/* Password Requirements */}
              <div className="mt-3 space-y-2 text-xs">
                <p className={password.length >= 8 ? 'text-emerald-600' : 'text-slate-500'}>
                  {password.length >= 8 ? '✓' : '○'} At least 8 characters
                </p>

                <p className={/[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`;' ]/.test(password) ? 'text-emerald-600' : 'text-slate-500'}>
                  {/[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`;' ]/.test(password) ? '✓' : '○'} At least one special character
                </p>

                <p className={
                  name.trim().split(/\s+/).filter((part) => part.length >= 2).some((part) => password.toLowerCase().includes(part.toLowerCase()))
                    ? 'text-rose-500'
                    : 'text-emerald-600'
                }>
                  {name.trim().split(/\s+/).filter((part) => part.length >= 2).some((part) => password.toLowerCase().includes(part.toLowerCase()))
                    ? '✗'
                    : '✓'} Must not contain your name
                </p>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Confirm password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  required
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
              </div>

              {/* Password Match Indicator */}
              {confirmPassword.length > 0 && (
                <p className={`mt-3 text-xs ${
                  password === confirmPassword
                    ? 'text-emerald-600'
                    : 'text-rose-500'
                }`}>
                  {password === confirmPassword
                    ? '✓ Passwords match'
                    : '✗ Passwords do not match'}
                </p>
              )}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2 text-sm text-slate-500">
              <input
  type="checkbox"
  checked={acceptedTerms}
  onChange={(e) => setAcceptedTerms(e.target.checked)}
  required
  className="mt-1 rounded border-slate-300 accent-indigo-600"
/>
              <span>
                I agree to the Terms of Service and Privacy Policy.
              </span>
            </label>

            {/* Submit */}
            <button
  type="submit"
  disabled={
    !name.trim() ||
    !email.trim() ||
    password.length < 8 ||
    !confirmPassword ||
    password !== confirmPassword ||
    !passwordHasSpecialChar ||
    passwordContainsName ||
    !acceptedTerms ||
     isSubmitting
  }
  className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-semibold text-white shadow-lg transition ${
    !name.trim() ||
    !email.trim() ||
    password.length < 8 ||
    !confirmPassword ||
    password !== confirmPassword ||
    !passwordHasSpecialChar ||
    passwordContainsName ||
    !acceptedTerms ||
isSubmitting
      ? 'cursor-not-allowed bg-gray-400 shadow-none'
      : 'bg-indigo-600 shadow-indigo-200 hover:bg-indigo-700'
  }`}
>
  {isSubmitting ? 'Creating account...' : 'Create Account'}
{!isSubmitting && <ArrowRight size={18} />}
</button>
          </form>

          {/* Login */}
          <div className="mt-6 border-t border-slate-100 pt-6 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
