"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    whatsapp: "",
    country: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        full_name: formData.fullName,
        whatsapp: formData.whatsapp,
        country: formData.country,
      }),
    })

    if (res.ok) {
      router.push("/auth/login?registered=true")
    } else {
      const data = await res.json()
      setError(data.error || "Signup failed")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6">
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6">Create Account</h1>
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
            required
          />
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
            required
          />
          <input
            type="tel"
            placeholder="WhatsApp"
            onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
            required
          />
          <input
            type="text"
            placeholder="Country"
            onChange={(e) => setFormData({...formData, country: e.target.value})}
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-electric-cyan text-navy font-bold rounded-lg hover:bg-electric-cyan/90"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        <p className="text-gray-400 mt-4 text-sm">
          Already have an account? <Link href="/auth/login" className="text-electric-cyan">Login</Link>
        </p>
      </div>
    </div>
  )
}