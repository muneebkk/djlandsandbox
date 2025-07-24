'use client'

import { useState } from 'react'
import { Mic, Plus, Music, Clock, Play, Pause, Save, Download, Upload } from 'lucide-react'

interface PlaysheetItem {
  id: number
  time: string
  artist: string
  song: string
  album: string
  duration: string
  type: 'music' | 'ad' | 'psa' | 'talk'
  cancon: boolean
  femcon: boolean
  new: boolean
  hit: boolean
}

export default function EpisodesPage() {
  const [selectedShow, setSelectedShow] = useState('The Morning Show')
  const [episodeTitle, setEpisodeTitle] = useState('Episode 45: Summer Vibes')
  const [episodeDate, setEpisodeDate] = useState('2024-01-15')
  const [episodeDuration, setEpisodeDuration] = useState('2:00:00')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState('00:00:00')

  const [playsheetItems, setPlaysheetItems] = useState<PlaysheetItem[]>([
    {
      id: 1,
      time: '00:00:00',
      artist: 'Dana & Aklen',
      song: 'Summer Nights',
      album: 'Beach Vibes',
      duration: '03:45',
      type: 'music',
      cancon: true,
      femcon: true,
      new: false,
      hit: true
    },
    {
      id: 2,
      time: '00:03:45',
      artist: 'Station ID',
      song: 'Station Identification',
      album: '',
      duration: '00:15',
      type: 'talk',
      cancon: false,
      femcon: false,
      new: false,
      hit: false
    },
    {
      id: 3,
      time: '00:04:00',
      artist: 'Mufaro Marimba',
      song: 'Rhythm of Life',
      album: 'African Beats',
      duration: '04:20',
      type: 'music',
      cancon: false,
      femcon: false,
      new: true,
      hit: false
    },
    {
      id: 4,
      time: '00:08:20',
      artist: 'Local Business',
      song: 'Advertisement',
      album: '',
      duration: '00:30',
      type: 'ad',
      cancon: false,
      femcon: false,
      new: false,
      hit: false
    }
  ])

  const addPlaysheetItem = () => {
    const newItem: PlaysheetItem = {
      id: Date.now(),
      time: '00:00:00',
      artist: '',
      song: '',
      album: '',
      duration: '00:00',
      type: 'music',
      cancon: false,
      femcon: false,
      new: false,
      hit: false
    }
    setPlaysheetItems([...playsheetItems, newItem])
  }

  const updatePlaysheetItem = (id: number, field: keyof PlaysheetItem, value: any) => {
    setPlaysheetItems(playsheetItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const deletePlaysheetItem = (id: number) => {
    setPlaysheetItems(playsheetItems.filter(item => item.id !== id))
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'music': return 'bg-blue-100 text-blue-800'
      case 'ad': return 'bg-green-100 text-green-800'
      case 'psa': return 'bg-purple-100 text-purple-800'
      case 'talk': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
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
              <a href="/reporting" className="hover:text-blue-200 transition-colors">Reporting</a>
              <a href="/episodes" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Episodes</a>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Episodes & Playsheets</h1>
          <p className="text-gray-600">Create and manage episode playlists and content</p>
        </div>

        {/* Episode Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Show</label>
              <select
                value={selectedShow}
                onChange={(e) => setSelectedShow(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>The Morning Show</option>
                <option>Afternoon Drive</option>
                <option>Evening Jazz</option>
                <option>Late Night Rock</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Episode Title</label>
              <input
                type="text"
                value={episodeTitle}
                onChange={(e) => setEpisodeTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={episodeDate}
                onChange={(e) => setEpisodeDate(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
              <input
                type="text"
                value={episodeDuration}
                onChange={(e) => setEpisodeDuration(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="HH:MM:SS"
              />
            </div>
          </div>
          
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-gray-500" />
                <span className="text-lg font-mono">{currentTime}</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-md transition-colors"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </button>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>Import Playsheet</span>
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Playsheet Table */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Playsheet</h2>
              <button
                onClick={addPlaysheetItem}
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Item</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Artist</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Song</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Album</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">CanCon</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">FemCon</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">New</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {playsheetItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        value={item.time}
                        onChange={(e) => updatePlaysheetItem(item.id, 'time', e.target.value)}
                        className="w-20 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="HH:MM:SS"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={item.type}
                        onChange={(e) => updatePlaysheetItem(item.id, 'type', e.target.value)}
                        className="border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="music">Music</option>
                        <option value="ad">Ad</option>
                        <option value="psa">PSA</option>
                        <option value="talk">Talk</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        value={item.artist}
                        onChange={(e) => updatePlaysheetItem(item.id, 'artist', e.target.value)}
                        className="w-32 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        value={item.song}
                        onChange={(e) => updatePlaysheetItem(item.id, 'song', e.target.value)}
                        className="w-32 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        value={item.album}
                        onChange={(e) => updatePlaysheetItem(item.id, 'album', e.target.value)}
                        className="w-32 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        value={item.duration}
                        onChange={(e) => updatePlaysheetItem(item.id, 'duration', e.target.value)}
                        className="w-16 border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="MM:SS"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={item.cancon}
                        onChange={(e) => updatePlaysheetItem(item.id, 'cancon', e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={item.femcon}
                        onChange={(e) => updatePlaysheetItem(item.id, 'femcon', e.target.checked)}
                        className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={item.new}
                        onChange={(e) => updatePlaysheetItem(item.id, 'new', e.target.checked)}
                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={item.hit}
                        onChange={(e) => updatePlaysheetItem(item.id, 'hit', e.target.checked)}
                        className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => deletePlaysheetItem(item.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6 flex justify-end">
          <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md transition-colors flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>Save Playsheet</span>
          </button>
        </div>
      </div>
    </div>
  )
} 