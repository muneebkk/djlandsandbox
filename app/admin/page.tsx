'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Settings, Calendar, Trash2, Save, LogOut } from 'lucide-react'

interface SocanPeriod {
  id: number
  socanId: string
  startDate: string
  endDate: string
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('socan-periods')
  const [startDate, setStartDate] = useState('07/24/2025')
  const [endDate, setEndDate] = useState('07/26/2025')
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

  const socanPeriods: SocanPeriod[] = [
    { id: 14, socanId: '14', startDate: '2019-01-16', endDate: '2019-01-20' },
    { id: 15, socanId: '15', startDate: '2019-06-02', endDate: '2019-06-05' },
    { id: 16, socanId: '16', startDate: '2019-08-25', endDate: '2019-08-28' },
    { id: 17, socanId: '17', startDate: '2019-10-23', endDate: '2019-10-27' },
    { id: 18, socanId: '18', startDate: '2020-02-12', endDate: '2020-02-16' },
    { id: 19, socanId: '19', startDate: '2020-09-27', endDate: '2020-09-30' },
  ]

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
              <div className="relative group">
                <a href="/admin" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Admin</a>
                <div className="absolute top-full left-0 mt-1 bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                  <a href="/admin" className="block px-4 py-2 text-sm text-white hover:bg-gray-700 whitespace-nowrap">
                    Socan Periods
                  </a>
                </div>
              </div>
              <a href="/charts" className="hover:text-blue-200 transition-colors">Charts</a>
              <a href="/shows" className="hover:text-blue-200 transition-colors">Shows</a>
              <a href="/reporting" className="hover:text-blue-200 transition-colors">Reporting</a>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Set Socan</h1>
          <p className="text-gray-600">Manage SOCAN periods and licensing information</p>
        </div>

        {/* Main Content Panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Date Range Selection */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">First select a date range:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date:</label>
                <input
                  type="text"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="MM/DD/YYYY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date:</label>
                <input
                  type="text"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="MM/DD/YYYY"
                />
              </div>
            </div>
            <div className="mt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                Create this SOCAN period
              </button>
            </div>
          </div>

          {/* Current SOCAN Periods */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">These are the current SOCAN periods that are set:</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Socan ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">End Time</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delete</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {socanPeriods.map((period) => (
                    <tr key={period.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{period.socanId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{period.startDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{period.endDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors">
                          Delete this period
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Important Note */}
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Note:</strong> Note that in order to end on midnight, you must select the next day at 00:00 as it only selects day, and not time!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 