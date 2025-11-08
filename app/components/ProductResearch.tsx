'use client'

import { useState, useEffect } from 'react'

interface Product {
  id: string
  name: string
  price: string
  rating: number
  source: 'amazon' | 'flipkart' | 'meesho'
  image: string
  url: string
  trend: 'rising' | 'hot' | 'viral'
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Earbuds Pro',
    price: '₹999',
    rating: 4.5,
    source: 'amazon',
    image: 'https://m.media-amazon.com/images/I/51K8Eo5PqWL._AC_SL1500_.jpg',
    url: '#',
    trend: 'viral'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: '₹1,499',
    rating: 4.3,
    source: 'flipkart',
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/smartwatch/w/7/z/-original-imagzyn9shmzhjfh.jpeg',
    url: '#',
    trend: 'hot'
  },
  {
    id: '3',
    name: 'LED Strip Lights 5M',
    price: '₹399',
    rating: 4.7,
    source: 'meesho',
    image: 'https://images.meesho.com/images/products/123/prod_123456_1234567890.jpg',
    url: '#',
    trend: 'rising'
  },
  {
    id: '4',
    name: 'Phone Camera Lens Kit',
    price: '₹799',
    rating: 4.6,
    source: 'amazon',
    image: 'https://m.media-amazon.com/images/I/61DlDjXzG4L._AC_SL1500_.jpg',
    url: '#',
    trend: 'viral'
  },
  {
    id: '5',
    name: 'Portable Phone Charger 20000mAh',
    price: '₹1,299',
    rating: 4.4,
    source: 'flipkart',
    image: 'https://rukminim2.flixcart.com/image/416/416/power-bank/y/c/z/mi-plm02zm-original-imaehuwz5gf7dwja.jpeg',
    url: '#',
    trend: 'hot'
  },
]

export default function ProductResearch() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [searching, setSearching] = useState(false)
  const [selectedSource, setSelectedSource] = useState<'all' | 'amazon' | 'flipkart' | 'meesho'>('all')

  const startSearch = () => {
    setSearching(true)
    setTimeout(() => {
      setSearching(false)
      setProducts([...mockProducts, ...mockProducts.slice(0, 2)])
    }, 3000)
  }

  const filteredProducts = selectedSource === 'all'
    ? products
    : products.filter(p => p.source === selectedSource)

  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-6">🔍 Product Research</h2>

      <div className="mb-6 flex flex-wrap gap-4">
        <button
          onClick={startSearch}
          disabled={searching}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {searching ? '🔄 Searching...' : '🚀 Search Viral Products'}
        </button>

        <div className="flex gap-2">
          {['all', 'amazon', 'flipkart', 'meesho'].map(source => (
            <button
              key={source}
              onClick={() => setSelectedSource(source as any)}
              className={`px-4 py-3 rounded-lg font-medium transition-all ${
                selectedSource === source
                  ? 'bg-purple-600'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {source.charAt(0).toUpperCase() + source.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {searching && (
        <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-400"></div>
            <div>
              <div className="font-semibold">AI Agent is searching...</div>
              <div className="text-sm text-gray-300">Analyzing trending products across Amazon, Flipkart & Meesho</div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white/10 rounded-lg overflow-hidden hover:bg-white/15 transition-all">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Product+Image'
                }}
              />
              <div className="absolute top-2 right-2 flex gap-2">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  product.trend === 'viral' ? 'bg-red-500' :
                  product.trend === 'hot' ? 'bg-orange-500' : 'bg-yellow-500'
                }`}>
                  {product.trend === 'viral' ? '🔥 VIRAL' :
                   product.trend === 'hot' ? '⭐ HOT' : '📈 RISING'}
                </span>
              </div>
              <div className="absolute top-2 left-2">
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  product.source === 'amazon' ? 'bg-orange-600' :
                  product.source === 'flipkart' ? 'bg-blue-600' : 'bg-pink-600'
                }`}>
                  {product.source.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-green-400">{product.price}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">⭐</span>
                  <span className="font-medium">{product.rating}</span>
                </div>
              </div>
              <button className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-all">
                ✅ Select for Campaign
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <div className="text-6xl mb-4">🔍</div>
          <div className="text-xl">No products found</div>
          <div className="text-sm mt-2">Try searching for viral products</div>
        </div>
      )}
    </div>
  )
}
