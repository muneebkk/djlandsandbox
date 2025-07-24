'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Radio, Users, Clock, FileText, BarChart3 } from 'lucide-react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    // Simple demo login - any username/password will work
    if (username.trim() && password.trim()) {
      setIsLoggedIn(true)
      // Store login state in localStorage for demo purposes
      localStorage.setItem('djland-logged-in', 'true')
      localStorage.setItem('djland-username', username)
      // Redirect to main page
      router.push('/main')
    } else {
      setError('Please enter both username and password')
    }
  }

  const handleDemoLogin = () => {
    setUsername('demo')
    setPassword('demo123')
    setIsLoggedIn(true)
    localStorage.setItem('djland-logged-in', 'true')
    localStorage.setItem('djland-username', 'demo')
    router.push('/main')
  }

  return (
    <div className="min-h-screen djland-gradient geometric-pattern">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Radio className="h-12 w-12 text-white mr-3" />
              <h1 className="text-4xl font-bold text-white">DJ Land</h1>
            </div>
            <p className="text-white/90 text-lg">Radio Content Management System</p>
          </div>

          {/* Login Form */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Welcome to DJ Land</h2>
              <p className="text-gray-600">Sign in to access your radio station dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-djland-500 focus:border-transparent transition-colors"
                  placeholder="Enter your username"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-djland-500 focus:border-transparent transition-colors"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-djland-600 to-djland-700 text-white py-3 px-4 rounded-lg font-medium hover:from-djland-700 hover:to-djland-800 transition-all duration-200 transform hover:scale-[1.02] shadow-lg"
              >
                Sign In
              </button>
            </form>

            {/* Demo Login Button */}
            <div className="mt-4">
              <button
                onClick={handleDemoLogin}
                className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Demo Login (Any credentials work)
              </button>
            </div>

            <div className="mt-6 text-center">
              <button className="text-djland-600 hover:text-djland-700 text-sm font-medium">
                Create New Account
              </button>
            </div>

            {/* Status Message */}
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm text-center">Logged Out</p>
            </div>

            {/* Contact Info */}
            <div className="mt-6 text-center text-sm text-gray-600">
              <p>Need help? Contact your station administrator</p>
              <p className="mt-1">For password recovery, email: admin@djland.com</p>
            </div>

            {/* Demo Info */}
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm text-center">
                <strong>Demo Mode:</strong> Enter any username and password to log in
              </p>
            </div>
          </div>

          {/* Feature Icons */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mx-auto w-16 h-16 flex items-center justify-center">
                <Mic className="h-8 w-8 text-white" />
              </div>
              <p className="text-white text-sm mt-2">Show Management</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mx-auto w-16 h-16 flex items-center justify-center">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <p className="text-white text-sm mt-2">Scheduling</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mx-auto w-16 h-16 flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <p className="text-white text-sm mt-2">Reports</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 