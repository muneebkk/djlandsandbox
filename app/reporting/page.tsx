'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, BarChart3, FileText, Download, Calendar, LogOut } from 'lucide-react'

export default function ReportingPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [startDate, setStartDate] = useState('2025-01-01')
  const [endDate, setEndDate] = useState('2025-12-31')
  const [username, setUsername] = useState('')
  const router = useRouter()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('djland-logged-in')
    const storedUsername = localStorage.getItem('djland-username')
    
    if (!isLoggedIn) {
      router.push('/')
      return
    }
    
    setUsername(storedUsername || 'User')
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('djland-logged-in')
    localStorage.removeItem('djland-username')
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Mic className="h-8 w-8" />
              <h1 className="text-2xl font-bold">DJ Land</h1>
            </div>
            <nav className="flex space-x-6">
              <a href="/membership" className="hover:text-blue-200 transition-colors">Membership</a>
              <a href="/notices" className="hover:text-blue-200 transition-colors">Notices</a>
              <a href="/admin" className="hover:text-blue-200 transition-colors">Admin</a>
              <a href="/charts" className="hover:text-blue-200 transition-colors">Charts</a>
              <a href="/shows" className="hover:text-blue-200 transition-colors">Shows</a>
              <a href="/reporting" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Reporting</a>
              <a href="/episodes" className="hover:text-blue-200 transition-colors">Episodes</a>
            </nav>
            <div className="flex items-center space-x-4">
              <span className="text-blue-200">Welcome, {username}!</span>
              <a href="/resources" className="hover:text-blue-200 transition-colors">Member Resources</a>
              <a href="/profile" className="hover:text-blue-200 transition-colors">My Profile</a>
              <button 
                onClick={handleLogout}
                className="hover:text-blue-200 transition-colors flex items-center space-x-1"
              >
                <LogOut className="h-4 w-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reporting</h1>
          <p className="text-gray-600">Generate and view station reports and analytics</p>
        </div>

        {/* Date Range Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Calendar className="h-6 w-6 text-gray-500" />
              <h2 className="text-lg font-semibold text-gray-900">Report Period</h2>
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="text-gray-500">to</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                <BarChart3 className="h-4 w-4" />
                <span>Generate Report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Panel */}
        <div className="bg-white rounded-lg shadow-md">
          {/* Sub Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('crtc')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'crtc'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                CRTC Reports
              </button>
              <button
                onClick={() => setActiveTab('music')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'music'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Music Analysis
              </button>
              <button
                onClick={() => setActiveTab('shows')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'shows'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Show Performance
              </button>
              <button
                onClick={() => setActiveTab('compliance')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'compliance'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Compliance
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-900">Station Overview</h2>
                
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6">
                    <div className="flex items-center">
                      <BarChart3 className="h-8 w-8 text-blue-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-blue-600">Total Shows</p>
                        <p className="text-2xl font-semibold text-blue-900">24</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center">
                      <FileText className="h-8 w-8 text-green-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-green-600">Episodes</p>
                        <p className="text-2xl font-semibold text-green-900">156</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-lg p-6">
                    <div className="flex items-center">
                      <Mic className="h-8 w-8 text-purple-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-purple-600">Active DJs</p>
                        <p className="text-2xl font-semibold text-purple-900">18</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-orange-50 rounded-lg p-6">
                    <div className="flex items-center">
                      <Calendar className="h-8 w-8 text-orange-600" />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-orange-600">Hours Broadcast</p>
                        <p className="text-2xl font-semibold text-orange-900">1,248</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">New episode uploaded: "The Morning Show - Episode 45"</span>
                      <span className="text-xs text-gray-500">2 hours ago</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">CRTC report generated for July 2025</span>
                      <span className="text-xs text-gray-500">1 day ago</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">New member registered: Sarah Johnson</span>
                      <span className="text-xs text-gray-500">2 days ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'crtc' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">CRTC Reports</h2>
                  <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                    <Download className="h-4 w-4" />
                    <span>Export Report</span>
                  </button>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 text-sm">
                    <strong>CRTC Compliance:</strong> All reports are automatically generated and submitted to meet Canadian broadcasting requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Canadian Content</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Required:</span>
                        <span className="text-sm font-medium">35%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Actual:</span>
                        <span className="text-sm font-medium text-green-600">42%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Female Content</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Required:</span>
                        <span className="text-sm font-medium">25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Actual:</span>
                        <span className="text-sm font-medium text-green-600">31%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '31%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'music' && (
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Music Analysis</h3>
                <p className="text-gray-600">Detailed music analytics and trends coming soon...</p>
              </div>
            )}

            {activeTab === 'shows' && (
              <div className="text-center py-12">
                <Mic className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Show Performance</h3>
                <p className="text-gray-600">Show ratings and performance metrics coming soon...</p>
              </div>
            )}

            {activeTab === 'compliance' && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Compliance Reports</h3>
                <p className="text-gray-600">Regulatory compliance tracking and reporting coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
} 