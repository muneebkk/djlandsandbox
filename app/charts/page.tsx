'use client'

import { useState } from 'react'
import { Mic, BarChart3, Calendar, Download } from 'lucide-react'

interface ChartItem {
  id: number
  artist: string
  song: string
  album: string
  showName: string
  date: string
  cc: boolean
  pl: boolean
}

export default function ChartsPage() {
  const [startDate, setStartDate] = useState('2024-01-01')
  const [endDate, setEndDate] = useState('2024-01-31')

  const chartData: ChartItem[] = [
    { id: 1, artist: 'Dana & Aklen', song: 'Summer Nights', album: 'Beach Vibes', showName: 'The Morning Show', date: '2024-01-15', cc: true, pl: true },
    { id: 2, artist: 'Mufaro Marimba', song: 'Rhythm of Life', album: 'African Beats', showName: 'World Music Hour', date: '2024-01-16', cc: false, pl: false },
    { id: 3, artist: 'The Local Band', song: 'City Lights', album: 'Urban Dreams', showName: 'Local Spotlight', date: '2024-01-17', cc: true, pl: true },
    { id: 4, artist: 'Sarah Johnson', song: 'Midnight Dreams', album: 'Night Tales', showName: 'Evening Jazz', date: '2024-01-18', cc: true, pl: false },
    { id: 5, artist: 'Rock Collective', song: 'Thunder Road', album: 'Highway Blues', showName: 'Rock Hour', date: '2024-01-19', cc: false, pl: true },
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
              <a href="/admin" className="hover:text-blue-200 transition-colors">Admin</a>
              <a href="/charts" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Charts</a>
              <a href="/shows" className="hover:text-blue-200 transition-colors">Shows</a>
              <a href="/reporting" className="hover:text-blue-200 transition-colors">Reporting</a>
              <a href="/episodes" className="hover:text-blue-200 transition-colors">Episodes</a>
            </nav>
            <div className="flex items-center space-x-4">
              <a href="/resources" className="hover:text-blue-200 transition-colors">Member Resources</a>
              <a href="/profile" className="hover:text-blue-200 transition-colors">My Profile</a>
              <a href="/" className="hover:text-blue-200 transition-colors">Log Out</a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Charts</h1>
          <p className="text-gray-600">View and analyze music charts and playlists</p>
        </div>

        {/* Date Range and Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Calendar className="h-6 w-6 text-gray-500" />
              <h2 className="text-lg font-semibold text-gray-900">Date Range</h2>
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
                <span>Load Charts</span>
              </button>
            </div>
          </div>
        </div>

        {/* Charts Table */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Music Charts</h2>
              <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Artist</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Song</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Album</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Show Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CC</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PL</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {chartData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.artist}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.song}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.album}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.showName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.cc ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.cc ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.pl ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {item.pl ? 'Yes' : 'No'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Statistics Summary */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BarChart3 className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Tracks</p>
                <p className="text-2xl font-semibold text-gray-900">{chartData.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold text-sm">CC</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Canadian Content</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {chartData.filter(item => item.cc).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">PL</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Playlist</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {chartData.filter(item => item.pl).length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Mic className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Unique Shows</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {new Set(chartData.map(item => item.showName)).size}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 