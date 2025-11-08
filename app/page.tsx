'use client'

import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import ProductResearch from './components/ProductResearch'
import ContentManager from './components/ContentManager'
import SocialMediaPoster from './components/SocialMediaPoster'
import Settings from './components/Settings'

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [automationStatus, setAutomationStatus] = useState<'running' | 'stopped'>('stopped')
  const [stats, setStats] = useState({
    productsFound: 0,
    postsCreated: 0,
    totalReach: 0,
    conversions: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      if (automationStatus === 'running') {
        setStats(prev => ({
          productsFound: prev.productsFound + Math.floor(Math.random() * 3),
          postsCreated: prev.postsCreated + Math.floor(Math.random() * 2),
          totalReach: prev.totalReach + Math.floor(Math.random() * 100),
          conversions: prev.conversions + Math.floor(Math.random() * 2),
        }))
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [automationStatus])

  const toggleAutomation = () => {
    setAutomationStatus(prev => prev === 'running' ? 'stopped' : 'running')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🤖 AI Affiliate Marketing Agent</h1>
          <p className="text-gray-300">Fully Automated Amazon, Flipkart & Meesho Marketing System</p>
        </header>

        <div className="mb-6 flex items-center justify-between bg-white/10 backdrop-blur-md rounded-lg p-4">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleAutomation}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                automationStatus === 'running'
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {automationStatus === 'running' ? '⏸️ Stop Automation' : '▶️ Start Automation'}
            </button>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${automationStatus === 'running' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="text-white font-medium">
                {automationStatus === 'running' ? 'Running' : 'Stopped'}
              </span>
            </div>
          </div>
          <div className="flex gap-6 text-white">
            <div>
              <div className="text-2xl font-bold">{stats.productsFound}</div>
              <div className="text-xs text-gray-300">Products Found</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.postsCreated}</div>
              <div className="text-xs text-gray-300">Posts Created</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.totalReach}</div>
              <div className="text-xs text-gray-300">Total Reach</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.conversions}</div>
              <div className="text-xs text-gray-300">Conversions</div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto">
          {['dashboard', 'products', 'content', 'social', 'settings'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-white text-purple-900'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
          {activeTab === 'dashboard' && <Dashboard stats={stats} automationStatus={automationStatus} />}
          {activeTab === 'products' && <ProductResearch />}
          {activeTab === 'content' && <ContentManager />}
          {activeTab === 'social' && <SocialMediaPoster />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </div>
    </div>
  )
}
