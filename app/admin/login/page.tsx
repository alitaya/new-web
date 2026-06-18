import { Suspense } from 'react'
import LoginForm from './LoginForm'

export default function AdminLoginPage() {
  return (
    <div
      className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4"
      style={{ fontFamily: 'Vazirmatn, sans-serif' }}
      dir="rtl"
    >
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold tracking-widest text-[#C9A96E]">MELIFA</h1>
          <p className="text-gray-400 text-sm mt-1">پنل مدیریت</p>
        </div>
        <Suspense fallback={<div className="h-64 bg-[#111] rounded-xl animate-pulse" />}>
          <LoginForm />
        </Suspense>
        <p className="text-center text-gray-600 text-xs mt-6">
          © {new Date().getFullYear()} Melifa Cosmetics
        </p>
      </div>
    </div>
  )
}
