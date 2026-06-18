'use client'

import { useState, FormEvent } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'

export default function LoginForm() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl  = searchParams.get('callbackUrl') ?? '/admin'
  const errorParam   = searchParams.get('error')

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(errorParam ? 'ایمیل یا رمز عبور اشتباه است' : '')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', {
      email,
      password,
      redirect:    false,
      callbackUrl,
    })

    setLoading(false)

    if (res?.ok) {
      router.push(callbackUrl)
      router.refresh()
    } else {
      setError('ایمیل یا رمز عبور اشتباه است')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#111] border border-[#2a2a2a] rounded-xl p-8 space-y-5"
    >
      <h2 className="text-white text-lg font-semibold text-center">ورود به پنل</h2>

      {error && (
        <div className="bg-red-900/30 border border-red-700 text-red-300 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-gray-400 text-sm">ایمیل</label>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
          placeholder="admin@example.com"
          dir="ltr"
        />
      </div>

      <div className="space-y-1">
        <label className="text-gray-400 text-sm">رمز عبور</label>
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#C9A96E] transition-colors"
          placeholder="••••••••"
          dir="ltr"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#C9A96E] hover:bg-[#b8955a] disabled:opacity-50 text-black font-semibold rounded-lg py-2.5 transition-colors"
      >
        {loading ? 'در حال ورود...' : 'ورود'}
      </button>
    </form>
  )
}
