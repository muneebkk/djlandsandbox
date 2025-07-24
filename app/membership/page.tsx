'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Search, Users, FileText, Settings, LogOut } from 'lucide-react'

interface Member {
  id: number
  name: string
  email: string
  phone: string
  type: string
  staffComments: string
  year: string
  delete: boolean
}

export default function MembershipPage() {
  const [activeTab, setActiveTab] = useState('view-member')
  const [searchBy, setSearchBy] = useState('Name')
  const [searchValue, setSearchValue] = useState('')
  const [paidFor, setPaidFor] = useState('2025/2026')
  const [orderBy, setOrderBy] = useState('renew-date')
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

  const membersData: Member[] = [
    {
      id: 1,
      name: 'Lauren Fiorillo',
      email: 'yourshoesuntiedshow@gmail.com',
      phone: '2362344230',
      type: 'Student',
      staffComments: '',
      year: '2025/2026',
      delete: false
    },
    {
      id: 2,
      name: 'muneeb kamran',
      email: 'mmk28@sfu.ca',
      phone: '6726672507',
      type: 'Student',
      staffComments: '',
      year: '2025/2026',
      delete: false
    },
    {
      id: 3,
      name: 'Saad Usmani',
      email: 'sau1@sfu.ca',
      phone: '6726670450',
      type: 'Student',
      staffComments: '',
      year: '2025/2026',
      delete: false
    }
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
              <a href="/membership" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Membership</a>
              <a href="/notices" className="hover:text-blue-200 transition-colors">Notices</a>
              <a href="/admin" className="hover:text-blue-200 transition-colors">Admin</a>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Membership</h1>
          <p className="text-gray-600">Manage station members and membership information</p>
        </div>

        {/* Main Content Panel */}
        <div className="bg-white rounded-lg shadow-md">
          {/* Sub Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('search-members')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'search-members'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Search Members
              </button>
              <button
                onClick={() => setActiveTab('view-member')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'view-member'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                View Member
              </button>
              <button
                onClick={() => setActiveTab('yearly-report')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'yearly-report'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Yearly Report
              </button>
              <button
                onClick={() => setActiveTab('membership-admin')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'membership-admin'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Membership Admin
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === 'view-member' && (
              <div className="space-y-6">
                {/* Search and Filter Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Search By:</label>
                    <select
                      value={searchBy}
                      onChange={(e) => setSearchBy(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>Name</option>
                      <option>Email</option>
                      <option>Phone</option>
                      <option>Type</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Enter a name</label>
                    <input
                      type="text"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Search for members..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Paid or Unpaid for</label>
                    <select
                      value={paidFor}
                      onChange={(e) => setPaidFor(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option>2025/2026</option>
                      <option>2024/2025</option>
                      <option>2023/2024</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Order By Renew Date</label>
                    <select
                      value={orderBy}
                      onChange={(e) => setOrderBy(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="renew-date">Renew Date</option>
                      <option value="name">Name</option>
                      <option value="type">Type</option>
                    </select>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                    <Search className="h-4 w-4" />
                    <span>Search</span>
                  </button>
                  <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors">
                    Save Comments
                  </button>
                </div>

                {/* Members Table */}
                <div className="bg-white rounded-lg border border-gray-200">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Staff Comments</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Delete</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {membersData.map((member) => (
                          <tr key={member.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{member.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.phone}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.type}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <input
                                type="text"
                                value={member.staffComments}
                                className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Add comments..."
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.year}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input
                                type="checkbox"
                                checked={member.delete}
                                onChange={() => {}}
                                className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'search-members' && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Search Members</h3>
                <p className="text-gray-600">Advanced member search functionality coming soon...</p>
              </div>
            )}

            {activeTab === 'yearly-report' && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Yearly Report</h3>
                <p className="text-gray-600">Annual membership reports and analytics coming soon...</p>
              </div>
            )}

            {activeTab === 'membership-admin' && (
              <div className="text-center py-12">
                <Settings className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Membership Admin</h3>
                <p className="text-gray-600">Administrative tools for membership management coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
} 