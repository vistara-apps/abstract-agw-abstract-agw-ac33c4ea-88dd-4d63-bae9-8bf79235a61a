'use client';

import { useState } from 'react';
import { ShoppingBagIcon, SparklesIcon, BoltIcon } from '@heroicons/react/24/outline';

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: string;
  type: 'skin' | 'boost' | 'pass';
  image: string;
}

export function Shop() {
  const [activeCategory, setActiveCategory] = useState<'skins' | 'boosts' | 'pass'>('skins');

  const shopItems: ShopItem[] = [
    {
      id: 'skin-1',
      name: 'Golden Frog',
      description: 'Shine bright with this luxurious golden skin',
      price: '500 Coins',
      type: 'skin',
      image: '🐸✨',
    },
    {
      id: 'skin-2',
      name: 'Ninja Frog',
      description: 'Stealth mode activated with this ninja outfit',
      price: '750 Coins',
      type: 'skin',
      image: '🐸🥷',
    },
    {
      id: 'skin-3',
      name: 'Royal Frog',
      description: 'Rule the leaderboard with this royal attire',
      price: '1000 Coins',
      type: 'skin',
      image: '🐸👑',
    },
    {
      id: 'boost-1',
      name: '2x Score Boost',
      description: 'Double your score for 24 hours',
      price: '$10 USD',
      type: 'boost',
      image: '⚡',
    },
    {
      id: 'boost-2',
      name: '5x Score Boost',
      description: 'Multiply your score by 5 for 24 hours',
      price: '$49 USD',
      type: 'boost',
      image: '⚡⚡',
    },
    {
      id: 'pass-1',
      name: 'Season Pass',
      description: 'Exclusive levels, missiles, music & 5% trap reduction',
      price: '£20/month',
      type: 'pass',
      image: '🎫',
    },
  ];

  const filteredItems = shopItems.filter((item) => {
    if (activeCategory === 'skins') return item.type === 'skin';
    if (activeCategory === 'boosts') return item.type === 'boost';
    if (activeCategory === 'pass') return item.type === 'pass';
    return false;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <ShoppingBagIcon className="w-8 h-8 text-green-400" />
          <h2 className="text-3xl font-bold text-white">Shop</h2>
        </div>
        <p className="text-gray-300">
          Customize your frog, boost your performance, and unlock exclusive content!
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveCategory('skins')}
          className={`px-6 py-3 rounded-lg font-bold text-lg transition-all duration-300 ${
            activeCategory === 'skins'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          <SparklesIcon className="w-5 h-5 inline mr-2" />
          Skins
        </button>
        <button
          onClick={() => setActiveCategory('boosts')}
          className={`px-6 py-3 rounded-lg font-bold text-lg transition-all duration-300 ${
            activeCategory === 'boosts'
              ? 'bg-blue-500 text-white shadow-lg'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          <BoltIcon className="w-5 h-5 inline mr-2" />
          Boosts
        </button>
        <button
          onClick={() => setActiveCategory('pass')}
          className={`px-6 py-3 rounded-lg font-bold text-lg transition-all duration-300 ${
            activeCategory === 'pass'
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          Season Pass
        </button>
      </div>

      {/* Shop Items Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-green-500 transition-all duration-300 hover:shadow-lg"
          >
            <div className="bg-gradient-to-br from-gray-700 to-gray-800 p-12 flex items-center justify-center">
              <div className="text-8xl">{item.image}</div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
              <p className="text-gray-400 mb-4 text-sm">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-green-400 font-bold text-lg">{item.price}</span>
                <button className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-lg transition-all duration-300">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coin Purchase Section */}
      {activeCategory === 'skins' && (
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 mt-8">
          <h3 className="text-2xl font-bold text-white mb-6">Buy In-Game Coins</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gray-700 rounded-lg p-6 text-center hover:bg-gray-600 transition-all duration-300 cursor-pointer">
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-2xl font-bold text-white mb-2">100 Coins</div>
              <div className="text-green-400 font-bold">$1 USD</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-6 text-center hover:bg-gray-600 transition-all duration-300 cursor-pointer">
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-2xl font-bold text-white mb-2">500 Coins</div>
              <div className="text-green-400 font-bold">$5 USD</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-6 text-center hover:bg-gray-600 transition-all duration-300 cursor-pointer border-2 border-green-500">
              <div className="text-xs bg-green-500 text-white px-2 py-1 rounded-full mb-2 inline-block">
                BEST VALUE
              </div>
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-2xl font-bold text-white mb-2">1200 Coins</div>
              <div className="text-green-400 font-bold">$10 USD</div>
            </div>
            <div className="bg-gray-700 rounded-lg p-6 text-center hover:bg-gray-600 transition-all duration-300 cursor-pointer">
              <div className="text-4xl mb-2">🪙</div>
              <div className="text-2xl font-bold text-white mb-2">2500 Coins</div>
              <div className="text-green-400 font-bold">$20 USD</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
