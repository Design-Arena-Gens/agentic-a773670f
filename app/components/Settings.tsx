'use client'

import { useState } from 'react'

export default function Settings() {
  const [settings, setSettings] = useState({
    // Affiliate Settings
    amazonAffiliateId: 'your-amazon-id',
    flipkartAffiliateId: 'your-flipkart-id',
    meeshoAffiliateId: 'your-meesho-id',

    // API Keys
    facebookPageToken: '',
    instagramAccessToken: '',
    pinterestAccessToken: '',
    youtubeApiKey: '',

    // Automation Settings
    autoPost: true,
    autoBoost: true,
    postFrequency: '4', // posts per day
    budget: '500', // daily budget in rupees

    // Product Research Settings
    minRating: '4.0',
    maxPrice: '2000',
    categories: ['Electronics', 'Fashion', 'Home', 'Beauty'],
  })

  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">⚙️ Settings</h2>

      {saved && (
        <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <div className="font-semibold">Settings saved successfully!</div>
              <div className="text-sm text-gray-300">Your changes have been applied</div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Affiliate IDs */}
        <section className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🔗 Affiliate IDs</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Amazon Affiliate ID</label>
              <input
                type="text"
                value={settings.amazonAffiliateId}
                onChange={(e) => setSettings({ ...settings, amazonAffiliateId: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="your-amazon-20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Flipkart Affiliate ID</label>
              <input
                type="text"
                value={settings.flipkartAffiliateId}
                onChange={(e) => setSettings({ ...settings, flipkartAffiliateId: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="yourid"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Meesho Affiliate ID</label>
              <input
                type="text"
                value={settings.meeshoAffiliateId}
                onChange={(e) => setSettings({ ...settings, meeshoAffiliateId: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="yourid"
              />
            </div>
          </div>
        </section>

        {/* Social Media API Keys */}
        <section className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🔑 Social Media API Keys</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Facebook Page Access Token</label>
              <input
                type="password"
                value={settings.facebookPageToken}
                onChange={(e) => setSettings({ ...settings, facebookPageToken: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="EAAxxxxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Instagram Access Token</label>
              <input
                type="password"
                value={settings.instagramAccessToken}
                onChange={(e) => setSettings({ ...settings, instagramAccessToken: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="IGQVJxxxxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Pinterest Access Token</label>
              <input
                type="password"
                value={settings.pinterestAccessToken}
                onChange={(e) => setSettings({ ...settings, pinterestAccessToken: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="pina_xxxxxxxxxx"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">YouTube API Key</label>
              <input
                type="password"
                value={settings.youtubeApiKey}
                onChange={(e) => setSettings({ ...settings, youtubeApiKey: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="AIzaxxxxxxxxxx"
              />
            </div>
          </div>
        </section>

        {/* Automation Settings */}
        <section className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🤖 Automation Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Auto Post</div>
                <div className="text-sm text-gray-400">Automatically post to social media</div>
              </div>
              <button
                onClick={() => setSettings({ ...settings, autoPost: !settings.autoPost })}
                className={`w-14 h-8 rounded-full transition-all ${
                  settings.autoPost ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-all ${
                  settings.autoPost ? 'ml-7' : 'ml-1'
                }`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Auto Boost</div>
                <div className="text-sm text-gray-400">Automatically boost high-performing posts</div>
              </div>
              <button
                onClick={() => setSettings({ ...settings, autoBoost: !settings.autoBoost })}
                className={`w-14 h-8 rounded-full transition-all ${
                  settings.autoBoost ? 'bg-green-500' : 'bg-gray-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-all ${
                  settings.autoBoost ? 'ml-7' : 'ml-1'
                }`}></div>
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Posts Per Day</label>
              <input
                type="number"
                value={settings.postFrequency}
                onChange={(e) => setSettings({ ...settings, postFrequency: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                min="1"
                max="20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Daily Budget (₹)</label>
              <input
                type="number"
                value={settings.budget}
                onChange={(e) => setSettings({ ...settings, budget: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                min="0"
              />
            </div>
          </div>
        </section>

        {/* Product Research Settings */}
        <section className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🔍 Product Research Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Minimum Rating</label>
              <input
                type="number"
                value={settings.minRating}
                onChange={(e) => setSettings({ ...settings, minRating: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                min="0"
                max="5"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Maximum Price (₹)</label>
              <input
                type="number"
                value={settings.maxPrice}
                onChange={(e) => setSettings({ ...settings, maxPrice: e.target.value })}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Categories</label>
              <div className="grid grid-cols-2 gap-2">
                {['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Books', 'Toys', 'Health'].map(category => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.categories.includes(category)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSettings({ ...settings, categories: [...settings.categories, category] })
                        } else {
                          setSettings({ ...settings, categories: settings.categories.filter(c => c !== category) })
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        <button
          onClick={handleSave}
          className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold text-lg transition-all"
        >
          💾 Save Settings
        </button>
      </div>
    </div>
  )
}
