'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Plus, Edit, Trash2, Pin, Calendar, User, LogOut } from 'lucide-react'

interface Notice {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
  isPinned: boolean
  priority: 'low' | 'medium' | 'high'
  category: string
  targetMembers: string[]
  isGlobal: boolean
}

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([
    {
      id: 1,
      title: 'Studio Equipment Maintenance',
      content: 'The main studio will be closed for equipment maintenance on Friday, July 25th from 2-6 PM. Please reschedule any shows during this time.',
      author: 'Technical Team',
      createdAt: '2025-07-24 09:30:00',
      isPinned: true,
      priority: 'high',
      category: 'Maintenance',
      targetMembers: [],
      isGlobal: true
    },
    {
      id: 2,
      title: 'New DJ Training Session',
      content: 'Welcome new DJs! Join us for a training session this Saturday at 10 AM. We\'ll cover studio equipment, broadcasting software, and station policies.',
      author: 'Training Coordinator',
      createdAt: '2025-07-23 14:15:00',
      isPinned: true,
      priority: 'medium',
      category: 'Training',
      targetMembers: ['New DJs', 'Training Group'],
      isGlobal: false
    },
    {
      id: 3,
      title: 'Community Meeting Reminder',
      content: 'Monthly community meeting this Wednesday at 7 PM in the conference room. All members welcome to attend and share ideas.',
      author: 'Station Manager',
      createdAt: '2025-07-22 16:45:00',
      isPinned: false,
      priority: 'medium',
      category: 'Meeting',
      targetMembers: [],
      isGlobal: true
    },
    {
      id: 4,
      title: 'Lost and Found',
      content: 'Found: Black wireless headphones in Studio B. If these are yours, please contact the front desk to claim them.',
      author: 'Studio Staff',
      createdAt: '2025-07-21 11:20:00',
      isPinned: false,
      priority: 'low',
      category: 'Lost & Found',
      targetMembers: [],
      isGlobal: true
    }
  ])

  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newNotice, setNewNotice] = useState({
    title: '',
    content: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    category: 'General',
    targetMembers: [] as string[],
    isGlobal: true
  })
  const [username, setUsername] = useState('')
  const [selectedMember, setSelectedMember] = useState('')
  const router = useRouter()

  // Sample member list for demonstration
  const availableMembers = [
    'Lauren Fiorillo',
    'muneeb kamran', 
    'Saad Usmani',
    'John Doe',
    'Jane Smith',
    'Mike Johnson',
    'Sarah Wilson',
    'Alex Chen',
    'Technical Team',
    'Training Coordinator',
    'Station Manager',
    'Studio Staff',
    'New DJs',
    'Training Group'
  ]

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

  const createNotice = () => {
    if (newNotice.title.trim() && newNotice.content.trim()) {
      const notice: Notice = {
        id: Date.now(),
        title: newNotice.title,
        content: newNotice.content,
        author: username,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        isPinned: false,
        priority: newNotice.priority,
        category: newNotice.category,
        targetMembers: newNotice.targetMembers,
        isGlobal: newNotice.isGlobal
      }
      
      setNotices([notice, ...notices])
      setNewNotice({ title: '', content: '', priority: 'medium', category: 'General', targetMembers: [], isGlobal: true })
      setShowCreateForm(false)
    }
  }

  const deleteNotice = (id: number) => {
    setNotices(notices.filter(notice => notice.id !== id))
  }

  const togglePin = (id: number) => {
    setNotices(notices.map(notice => 
      notice.id === id ? { ...notice, isPinned: !notice.isPinned } : notice
    ))
  }

  const addTargetMember = () => {
    if (selectedMember && !newNotice.targetMembers.includes(selectedMember)) {
      setNewNotice({
        ...newNotice,
        targetMembers: [...newNotice.targetMembers, selectedMember],
        isGlobal: false
      })
      setSelectedMember('')
    }
  }

  const removeTargetMember = (member: string) => {
    const updatedMembers = newNotice.targetMembers.filter(m => m !== member)
    setNewNotice({
      ...newNotice,
      targetMembers: updatedMembers,
      isGlobal: updatedMembers.length === 0
    })
  }

  const toggleGlobalVisibility = () => {
    setNewNotice({
      ...newNotice,
      isGlobal: !newNotice.isGlobal,
      targetMembers: !newNotice.isGlobal ? [] : newNotice.targetMembers
    })
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Maintenance': return 'bg-blue-100 text-blue-800'
      case 'Training': return 'bg-purple-100 text-purple-800'
      case 'Meeting': return 'bg-indigo-100 text-indigo-800'
      case 'Lost & Found': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const sortedNotices = [...notices].sort((a, b) => {
    // Pinned notices first
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    // Then by creation date (newest first)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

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
              <a href="/notices" className="bg-blue-700 px-3 py-2 rounded-md text-white font-medium">Notices</a>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Notices</h1>
          <p className="text-gray-600">Share important updates and announcements with the community</p>
        </div>

        {/* Create Notice Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Create New Notice</span>
          </button>
        </div>

        {/* Create Notice Form */}
        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Notice</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter notice title..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={newNotice.content}
                  onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
                  rows={4}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter notice content..."
                />
              </div>
              
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                   <select
                     value={newNotice.priority}
                     onChange={(e) => setNewNotice({ ...newNotice, priority: e.target.value as 'low' | 'medium' | 'high' })}
                     className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   >
                     <option value="low">Low</option>
                     <option value="medium">Medium</option>
                     <option value="high">High</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                   <select
                     value={newNotice.category}
                     onChange={(e) => setNewNotice({ ...newNotice, category: e.target.value })}
                     className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   >
                     <option value="General">General</option>
                     <option value="Maintenance">Maintenance</option>
                     <option value="Training">Training</option>
                     <option value="Meeting">Meeting</option>
                     <option value="Lost & Found">Lost & Found</option>
                     <option value="Event">Event</option>
                     <option value="Emergency">Emergency</option>
                   </select>
                 </div>
               </div>

               {/* Member Targeting */}
               <div>
                 <div className="flex items-center space-x-3 mb-3">
                   <input
                     type="checkbox"
                     id="global-visibility"
                     checked={newNotice.isGlobal}
                     onChange={toggleGlobalVisibility}
                     className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                   />
                   <label htmlFor="global-visibility" className="text-sm font-medium text-gray-700">
                     Global visibility (all members can see)
                   </label>
                 </div>
                 
                 {!newNotice.isGlobal && (
                   <div className="space-y-3">
                     <label className="block text-sm font-medium text-gray-700">Target specific members:</label>
                     
                     {/* Selected Members */}
                     {newNotice.targetMembers.length > 0 && (
                       <div className="flex flex-wrap gap-2 mb-3">
                         {newNotice.targetMembers.map((member) => (
                           <span
                             key={member}
                             className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                           >
                             {member}
                             <button
                               type="button"
                               onClick={() => removeTargetMember(member)}
                               className="ml-2 text-blue-600 hover:text-blue-800"
                             >
                               ×
                             </button>
                           </span>
                         ))}
                       </div>
                     )}
                     
                     {/* Add Member */}
                     <div className="flex items-center space-x-2">
                       <select
                         value={selectedMember}
                         onChange={(e) => setSelectedMember(e.target.value)}
                         className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       >
                         <option value="">Select a member...</option>
                         {availableMembers
                           .filter(member => !newNotice.targetMembers.includes(member))
                           .map((member) => (
                             <option key={member} value={member}>{member}</option>
                           ))
                         }
                       </select>
                       <button
                         type="button"
                         onClick={addTargetMember}
                         disabled={!selectedMember}
                         className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-3 rounded-md transition-colors text-sm"
                       >
                         Add
                       </button>
                     </div>
                   </div>
                 )}
               </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={createNotice}
                  className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors"
                >
                  Create Notice
                </button>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${
                notice.isPinned ? 'border-blue-500' : 'border-gray-200'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {notice.isPinned && <Pin className="h-4 w-4 text-blue-500" />}
                    <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <User className="h-4 w-4" />
                    <span>{notice.author}</span>
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => togglePin(notice.id)}
                    className={`p-1 rounded ${
                      notice.isPinned ? 'text-blue-500' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Pin className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => deleteNotice(notice.id)}
                    className="p-1 text-gray-400 hover:text-red-600 rounded"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-4 leading-relaxed">{notice.content}</p>

                             {/* Tags */}
               <div className="flex items-center space-x-2">
                 <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(notice.priority)}`}>
                   {notice.priority.toUpperCase()}
                 </span>
                 <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(notice.category)}`}>
                   {notice.category}
                 </span>
                 {!notice.isGlobal && notice.targetMembers.length > 0 && (
                   <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                     Targeted
                   </span>
                 )}
                 {notice.isGlobal && (
                   <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                     Global
                   </span>
                 )}
               </div>

               {/* Target Members */}
               {!notice.isGlobal && notice.targetMembers.length > 0 && (
                 <div className="mt-3">
                   <p className="text-xs text-gray-500 mb-1">Visible to:</p>
                   <div className="flex flex-wrap gap-1">
                     {notice.targetMembers.map((member) => (
                       <span
                         key={member}
                         className="inline-flex items-center px-2 py-1 rounded text-xs bg-purple-50 text-purple-700 border border-purple-200"
                       >
                         {member}
                       </span>
                     ))}
                   </div>
                 </div>
               )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {notices.length === 0 && (
          <div className="text-center py-12">
            <Pin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notices yet</h3>
            <p className="text-gray-600">Be the first to create a community notice!</p>
          </div>
        )}
      </div>
    </div>
  )
} 