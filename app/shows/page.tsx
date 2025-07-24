'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Music, Users, Globe, Upload, Plus, Save, LogOut } from 'lucide-react'

export default function ShowsPage() {
  const [selectedShow, setSelectedShow] = useState('ACE IT')
  const [showName, setShowName] = useState('ACE IT')
  const [isActive, setIsActive] = useState(true)
  const [memberOwners, setMemberOwners] = useState(['Burnaby North High School'])
  const [newVolunteer, setNewVolunteer] = useState('')
  const [hosts, setHosts] = useState('')
  const [primaryGenres, setPrimaryGenres] = useState<string[]>([])
  const [newPrimaryGenre, setNewPrimaryGenre] = useState('')
  const [secondaryGenres, setSecondaryGenres] = useState<string[]>([])
  const [newSecondaryGenre, setNewSecondaryGenre] = useState('')
  const [showAlert, setShowAlert] = useState('')
  const [description, setDescription] = useState('')
  const [website, setWebsite] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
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

  const addMemberOwner = () => {
    if (newVolunteer.trim()) {
      setMemberOwners([...memberOwners, newVolunteer.trim()])
      setNewVolunteer('')
    }
  }

  const removeMemberOwner = (index: number) => {
    setMemberOwners(memberOwners.filter((_, i) => i !== index))
  }

  const addPrimaryGenre = () => {
    if (newPrimaryGenre.trim()) {
      setPrimaryGenres([...primaryGenres, newPrimaryGenre.trim()])
      setNewPrimaryGenre('')
    }
  }

  const addSecondaryGenre = () => {
    if (newSecondaryGenre.trim()) {
      setSecondaryGenres([...secondaryGenres, newSecondaryGenre.trim()])
      setNewSecondaryGenre('')
    }
  }

  const removeSecondaryGenre = (index: number) => {
    setSecondaryGenres(secondaryGenres.filter((_, i) => i !== index))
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
              <a href="/shows" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Shows</a>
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Shows</h1>
          <p className="text-gray-600">Manage radio shows and their settings</p>
        </div>

        {/* Main Content Panel */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {/* Header with Show Selection */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Select show to edit:</span>
              <select
                value={selectedShow}
                onChange={(e) => setSelectedShow(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>ACE IT</option>
                <option>The Morning Show</option>
                <option>Afternoon Drive</option>
                <option>Evening Jazz</option>
                <option>Late Night Rock</option>
              </select>
            </div>
            <button className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create a New Show</span>
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            {/* Show Name and Active Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Show name:</label>
                <input
                  type="text"
                  value={showName}
                  onChange={(e) => setShowName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="active"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="active" className="text-sm font-medium text-gray-700">
                  Is show active?
                </label>
              </div>
            </div>

            {/* Member Owners */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Member Owners:</label>
              <div className="space-y-2">
                {memberOwners.map((owner, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900">{owner}</span>
                    <button
                      onClick={() => removeMemberOwner(index)}
                      className="text-red-600 hover:text-red-900 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className="flex items-center space-x-2">
                  <select
                    value={newVolunteer}
                    onChange={(e) => setNewVolunteer(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">New Volunteer</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Mike Johnson">Mike Johnson</option>
                  </select>
                  <button
                    onClick={addMemberOwner}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-md transition-colors text-sm"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Show Hosts */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Show Host(s):</label>
              <input
                type="text"
                value={hosts}
                onChange={(e) => setHosts(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter show hosts..."
              />
            </div>

            {/* Primary Genres */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Primary Genres:</label>
              <div className="flex items-center space-x-2">
                <select
                  value={newPrimaryGenre}
                  onChange={(e) => setNewPrimaryGenre(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Genre</option>
                  <option value="Pop">Pop</option>
                  <option value="Rock">Rock</option>
                  <option value="Jazz">Jazz</option>
                  <option value="Hip Hop">Hip Hop</option>
                  <option value="Electronic">Electronic</option>
                  <option value="Classical">Classical</option>
                </select>
                <button
                  onClick={addPrimaryGenre}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-md transition-colors text-sm"
                >
                  Add Primary Genre
                </button>
              </div>
              {primaryGenres.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {primaryGenres.map((genre, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {genre}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary Genres */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Genres:</label>
              <div className="space-y-2">
                {secondaryGenres.map((genre, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900">{genre}</span>
                    <button
                      onClick={() => removeSecondaryGenre(index)}
                      className="text-red-600 hover:text-red-900 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={newSecondaryGenre}
                    onChange={(e) => setNewSecondaryGenre(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Secondary Genre Name"
                  />
                  <button
                    onClick={addSecondaryGenre}
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-md transition-colors text-sm"
                  >
                    Add Secondary Genre
                  </button>
                </div>
              </div>
            </div>

            {/* Show Alert */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Show Alert:</label>
              <textarea
                value={showAlert}
                onChange={(e) => setShowAlert(e.target.value)}
                rows={3}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Any alerts or special announcements..."
              />
            </div>

            {/* Show Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Show Description:</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Detailed description of the show..."
              />
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Website:</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com"
              />
            </div>

            {/* Show Image */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Show Image:</label>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      {imageFile ? imageFile.name : 'Either choose files, or drag files'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors cursor-pointer"
                >
                  Choose Files
                </label>
              </div>
              {!imageFile && <p className="text-sm text-gray-500 mt-1">No file chosen</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 