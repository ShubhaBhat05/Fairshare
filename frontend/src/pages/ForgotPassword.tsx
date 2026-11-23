
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, Mail, ArrowLeft, ArrowRight } from 'lucide-react'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)    

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  if (!email.trim()) {
    alert('Please enter your email address.')
    return
  }

  setSubmitted(true)
}

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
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

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
  {submitted ? (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <Mail size={28} />
      </div>

      <h2 className="mt-5 text-2xl font-bold text-slate-900">
        Reset link sent!
      </h2>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        If an account exists with the email address below, you'll receive
        instructions to reset your password.
      </p>

      <p className="mt-4 break-all font-medium text-indigo-600">
        {email}
      </p>

      <Link
        to="/login"
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
      >
        <ArrowLeft size={18} />
        Back to Sign In
      </Link>
    </div>
  ) : (
    <>
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-slate-900">
          Forgot password?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Enter your registered email address. We'll help you reset your password.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          Send Reset Link
          <ArrowRight size={18} />
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-6 text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      </div>
    </>
  )}
</div>
      </div>
    </div>
  )
}

export default ForgotPassword
