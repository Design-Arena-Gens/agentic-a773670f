'use client'

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const recentData = [
  { name: 'Mon', posts: 12, reach: 4500, conversions: 23 },
  { name: 'Tue', posts: 15, reach: 5200, conversions: 31 },
  { name: 'Wed', posts: 10, reach: 3800, conversions: 19 },
  { name: 'Thu', posts: 18, reach: 6100, conversions: 42 },
  { name: 'Fri', posts: 20, reach: 7300, conversions: 55 },
  { name: 'Sat', posts: 25, reach: 8900, conversions: 68 },
  { name: 'Sun', posts: 22, reach: 8200, conversions: 61 },
]

interface DashboardProps {
  stats: {
    productsFound: number
    postsCreated: number
    totalReach: number
    conversions: number
  }
  automationStatus: string
}

export default function Dashboard({ stats, automationStatus }: DashboardProps) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">📊 Dashboard Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-lg">
          <div className="text-3xl font-bold">{stats.productsFound}</div>
          <div className="text-sm opacity-90">Viral Products Found</div>
          <div className="text-xs mt-2 opacity-75">↑ 12% from last week</div>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-lg">
          <div className="text-3xl font-bold">{stats.postsCreated}</div>
          <div className="text-sm opacity-90">Posts Created</div>
          <div className="text-xs mt-2 opacity-75">↑ 8% from last week</div>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-6 rounded-lg">
          <div className="text-3xl font-bold">{stats.totalReach.toLocaleString()}</div>
          <div className="text-sm opacity-90">Total Reach</div>
          <div className="text-xs mt-2 opacity-75">↑ 25% from last week</div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-6 rounded-lg">
          <div className="text-3xl font-bold">{stats.conversions}</div>
          <div className="text-sm opacity-90">Conversions</div>
          <div className="text-xs mt-2 opacity-75">↑ 18% from last week</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white/5 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">📈 Weekly Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={recentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="name" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="reach" stroke="#8b5cf6" strokeWidth={2} />
              <Line type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/5 p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">📊 Post Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={recentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
              <XAxis dataKey="name" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="posts" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white/5 p-6 rounded-lg">
        <h3 className="text-xl font-bold mb-4">🔥 Recent Activities</h3>
        <div className="space-y-3">
          {automationStatus === 'running' ? (
            <>
              <ActivityItem icon="🔍" text="Found viral product: Wireless Earbuds Pro" time="2 min ago" />
              <ActivityItem icon="📸" text="Downloaded viral ad from Pinterest" time="3 min ago" />
              <ActivityItem icon="📱" text="Posted to Instagram & Facebook" time="5 min ago" />
              <ActivityItem icon="🎯" text="Affiliate link added & boosted" time="7 min ago" />
              <ActivityItem icon="✅" text="Campaign running successfully" time="10 min ago" />
            </>
          ) : (
            <div className="text-gray-400 text-center py-8">
              Start automation to see recent activities
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function ActivityItem({ icon, text, time }: { icon: string; text: string; time: string }) {
  return (
    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg">
      <div className="text-2xl">{icon}</div>
      <div className="flex-1">
        <div className="font-medium">{text}</div>
        <div className="text-xs text-gray-400">{time}</div>
      </div>
    </div>
  )
}
