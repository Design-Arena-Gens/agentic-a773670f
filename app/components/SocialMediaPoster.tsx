'use client'

import { useState } from 'react'

interface Post {
  id: string
  platform: 'facebook' | 'instagram' | 'pinterest' | 'youtube'
  content: string
  image: string
  status: 'scheduled' | 'posted' | 'boosted' | 'failed'
  scheduledTime?: string
  postedTime?: string
  engagement: {
    reach: number
    clicks: number
    conversions: number
  }
}

const mockPosts: Post[] = [
  {
    id: '1',
    platform: 'facebook',
    content: '🔥 Best Wireless Earbuds Under ₹1000!',
    image: 'https://i.pinimg.com/564x/12/34/56/123456789abcdef.jpg',
    status: 'boosted',
    postedTime: '2 hours ago',
    engagement: { reach: 5423, clicks: 234, conversions: 12 }
  },
  {
    id: '2',
    platform: 'instagram',
    content: '⌚ Track Your Fitness Goals! Smart Watch Deal!',
    image: 'https://i.pinimg.com/564x/78/90/ab/7890abcdef12345.jpg',
    status: 'posted',
    postedTime: '5 hours ago',
    engagement: { reach: 3211, clicks: 156, conversions: 8 }
  },
  {
    id: '3',
    platform: 'pinterest',
    content: '✨ Transform Your Room! RGB LED Lights!',
    image: 'https://i.pinimg.com/564x/cd/ef/12/cdef123456789ab.jpg',
    status: 'posted',
    postedTime: '8 hours ago',
    engagement: { reach: 7654, clicks: 423, conversions: 19 }
  },
  {
    id: '4',
    platform: 'youtube',
    content: '📱 Phone Camera Lens Kit - Review & Demo',
    image: 'https://i.pinimg.com/564x/ab/cd/ef/abcdef123456789.jpg',
    status: 'scheduled',
    scheduledTime: 'Tomorrow at 6:00 PM',
    engagement: { reach: 0, clicks: 0, conversions: 0 }
  },
]

export default function SocialMediaPoster() {
  const [posts, setPosts] = useState<Post[]>(mockPosts)
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'facebook' | 'instagram' | 'pinterest' | 'youtube'>('all')
  const [posting, setPosting] = useState(false)

  const startBulkPost = () => {
    setPosting(true)
    setTimeout(() => {
      setPosting(false)
    }, 3000)
  }

  const filteredPosts = selectedPlatform === 'all'
    ? posts
    : posts.filter(p => p.platform === selectedPlatform)

  const getPlatformIcon = (platform: string) => {
    const icons = {
      facebook: '📘',
      instagram: '📷',
      pinterest: '📌',
      youtube: '📺'
    }
    return icons[platform as keyof typeof icons] || '📱'
  }

  const getPlatformColor = (platform: string) => {
    const colors = {
      facebook: 'bg-blue-600',
      instagram: 'bg-gradient-to-r from-purple-600 to-pink-600',
      pinterest: 'bg-red-600',
      youtube: 'bg-red-700'
    }
    return colors[platform as keyof typeof colors] || 'bg-gray-600'
  }

  const getStatusColor = (status: string) => {
    const colors = {
      scheduled: 'bg-yellow-500',
      posted: 'bg-green-500',
      boosted: 'bg-purple-500',
      failed: 'bg-red-500'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-500'
  }

  const totalStats = posts.reduce((acc, post) => ({
    reach: acc.reach + post.engagement.reach,
    clicks: acc.clicks + post.engagement.clicks,
    conversions: acc.conversions + post.engagement.conversions
  }), { reach: 0, clicks: 0, conversions: 0 })

  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">📱 Social Media Poster</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-4 rounded-lg">
          <div className="text-3xl font-bold">{totalStats.reach.toLocaleString()}</div>
          <div className="text-sm opacity-90">Total Reach</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-700 p-4 rounded-lg">
          <div className="text-3xl font-bold">{totalStats.clicks.toLocaleString()}</div>
          <div className="text-sm opacity-90">Total Clicks</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-4 rounded-lg">
          <div className="text-3xl font-bold">{totalStats.conversions}</div>
          <div className="text-sm opacity-90">Total Conversions</div>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-4">
        <button
          onClick={startBulkPost}
          disabled={posting}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {posting ? '📤 Posting to all platforms...' : '📤 Post to All Platforms'}
        </button>

        <div className="flex gap-2">
          {['all', 'facebook', 'instagram', 'pinterest', 'youtube'].map(platform => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform as any)}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                selectedPlatform === platform
                  ? 'bg-blue-600'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {platform === 'all' ? '🌐 All' : getPlatformIcon(platform) + ' ' + platform.charAt(0).toUpperCase() + platform.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {posting && (
        <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
            <div>
              <div className="font-semibold">Posting to social media platforms...</div>
              <div className="text-sm text-gray-300">Adding affiliate links and scheduling posts</div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white/10 rounded-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/4 relative">
                <img
                  src={post.image}
                  alt="Post"
                  className="w-full h-48 md:h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x300?text=Post+Image'
                  }}
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getPlatformColor(post.platform)}`}>
                    {getPlatformIcon(post.platform)} {post.platform.toUpperCase()}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(post.status)}`}>
                    {post.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="md:w-3/4 p-4">
                <p className="text-sm mb-3">{post.content}</p>

                {post.status === 'scheduled' && post.scheduledTime && (
                  <div className="bg-yellow-500/20 border border-yellow-500 rounded p-2 mb-3 text-sm">
                    ⏰ Scheduled for: {post.scheduledTime}
                  </div>
                )}

                {post.postedTime && (
                  <div className="text-xs text-gray-400 mb-3">
                    Posted {post.postedTime}
                  </div>
                )}

                {(post.status === 'posted' || post.status === 'boosted') && (
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="bg-white/10 p-3 rounded">
                      <div className="text-2xl font-bold">{post.engagement.reach.toLocaleString()}</div>
                      <div className="text-xs text-gray-400">Reach</div>
                    </div>
                    <div className="bg-white/10 p-3 rounded">
                      <div className="text-2xl font-bold">{post.engagement.clicks}</div>
                      <div className="text-xs text-gray-400">Clicks</div>
                    </div>
                    <div className="bg-white/10 p-3 rounded">
                      <div className="text-2xl font-bold">{post.engagement.conversions}</div>
                      <div className="text-xs text-gray-400">Conversions</div>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {post.status === 'posted' && (
                    <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-semibold transition-all">
                      🚀 Boost Post
                    </button>
                  )}
                  {post.status === 'boosted' && (
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold">
                      ✅ Boosted
                    </button>
                  )}
                  {post.status === 'scheduled' && (
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold transition-all">
                      ✏️ Edit Schedule
                    </button>
                  )}
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all">
                    📊 View Analytics
                  </button>
                  <button className="px-4 py-2 bg-red-600/50 hover:bg-red-600 rounded-lg text-sm font-semibold transition-all">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-6xl mb-4">📱</div>
          <div className="text-xl">No posts found</div>
          <div className="text-sm mt-2">Create content and post to social media</div>
        </div>
      )}
    </div>
  )
}
