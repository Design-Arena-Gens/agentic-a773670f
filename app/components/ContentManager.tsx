'use client'

import { useState } from 'react'

interface ContentItem {
  id: string
  product: string
  image: string
  caption: string
  source: string
  status: 'ready' | 'processing' | 'posted'
  platforms: string[]
  engagement: {
    likes: number
    shares: number
    comments: number
  }
}

const mockContent: ContentItem[] = [
  {
    id: '1',
    product: 'Wireless Earbuds Pro',
    image: 'https://i.pinimg.com/564x/12/34/56/123456789abcdef.jpg',
    caption: '🔥 Best Wireless Earbuds Under ₹1000! Limited Stock! 🎧 Crystal Clear Sound ⚡ Fast Charging 💯 5 Star Rating',
    source: 'Pinterest',
    status: 'posted',
    platforms: ['Facebook', 'Instagram', 'Pinterest'],
    engagement: { likes: 1243, shares: 89, comments: 54 }
  },
  {
    id: '2',
    product: 'Smart Fitness Watch',
    image: 'https://i.pinimg.com/564x/78/90/ab/7890abcdef12345.jpg',
    caption: '⌚ Track Your Fitness Goals! Smart Watch Deal! 💪 Heart Rate Monitor 📱 Notification Alerts 🏃 Multiple Sports Modes',
    source: 'Pinterest',
    status: 'ready',
    platforms: ['Instagram', 'YouTube'],
    engagement: { likes: 0, shares: 0, comments: 0 }
  },
  {
    id: '3',
    product: 'LED Strip Lights',
    image: 'https://i.pinimg.com/564x/cd/ef/12/cdef123456789ab.jpg',
    caption: '✨ Transform Your Room! RGB LED Lights! 🌈 16 Million Colors 🎮 Gaming Setup Perfect 🎵 Music Sync Feature',
    source: 'Pinterest',
    status: 'processing',
    platforms: ['Facebook', 'Pinterest'],
    engagement: { likes: 0, shares: 0, comments: 0 }
  },
]

export default function ContentManager() {
  const [content, setContent] = useState<ContentItem[]>(mockContent)
  const [downloading, setDownloading] = useState(false)

  const downloadContent = () => {
    setDownloading(true)
    setTimeout(() => {
      setDownloading(false)
      const newContent: ContentItem = {
        id: Date.now().toString(),
        product: 'New Viral Product',
        image: 'https://i.pinimg.com/564x/ab/cd/ef/abcdef123456789.jpg',
        caption: '🔥 Trending Now! Must Have Product!',
        source: 'Pinterest',
        status: 'ready',
        platforms: [],
        engagement: { likes: 0, shares: 0, comments: 0 }
      }
      setContent([newContent, ...content])
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-blue-500'
      case 'processing': return 'bg-yellow-500'
      case 'posted': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">📸 Content Manager</h2>

      <div className="mb-6">
        <button
          onClick={downloadContent}
          disabled={downloading}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {downloading ? '⬇️ Downloading from Pinterest...' : '⬇️ Download Viral Content'}
        </button>
      </div>

      {downloading && (
        <div className="bg-purple-500/20 border border-purple-500 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-400"></div>
            <div>
              <div className="font-semibold">Downloading viral ads from Pinterest...</div>
              <div className="text-sm text-gray-300">Finding the best performing content for your products</div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {content.map(item => (
          <div key={item.id} className="bg-white/10 rounded-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 relative">
                <img
                  src={item.image}
                  alt={item.product}
                  className="w-full h-48 md:h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x400?text=Content+Image'
                  }}
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(item.status)}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="md:w-2/3 p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg">{item.product}</h3>
                  <span className="text-xs bg-pink-600 px-2 py-1 rounded">{item.source}</span>
                </div>

                <p className="text-sm text-gray-300 mb-3 line-clamp-3">{item.caption}</p>

                {item.platforms.length > 0 && (
                  <div className="mb-3">
                    <div className="text-xs text-gray-400 mb-1">Posted on:</div>
                    <div className="flex flex-wrap gap-2">
                      {item.platforms.map(platform => (
                        <span key={platform} className="text-xs bg-white/20 px-2 py-1 rounded">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.status === 'posted' && (
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-white/10 p-2 rounded text-center">
                      <div className="text-xl font-bold">❤️ {item.engagement.likes}</div>
                      <div className="text-xs text-gray-400">Likes</div>
                    </div>
                    <div className="bg-white/10 p-2 rounded text-center">
                      <div className="text-xl font-bold">🔄 {item.engagement.shares}</div>
                      <div className="text-xs text-gray-400">Shares</div>
                    </div>
                    <div className="bg-white/10 p-2 rounded text-center">
                      <div className="text-xl font-bold">💬 {item.engagement.comments}</div>
                      <div className="text-xs text-gray-400">Comments</div>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {item.status === 'ready' && (
                    <button className="flex-1 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold transition-all">
                      📤 Post to Social Media
                    </button>
                  )}
                  {item.status === 'posted' && (
                    <button className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold transition-all">
                      🚀 Boost Post
                    </button>
                  )}
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all">
                    ✏️ Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {content.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-6xl mb-4">📸</div>
          <div className="text-xl">No content available</div>
          <div className="text-sm mt-2">Download viral content from Pinterest to get started</div>
        </div>
      )}
    </div>
  )
}
