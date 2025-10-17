'use client';

import { useState } from 'react';
import { useAccount, useDisconnect, useBalance } from 'wagmi';
import { Header } from './Header';
import { GameCanvas } from './GameCanvas';
import { Leaderboard } from './Leaderboard';
import { Shop } from './Shop';
import { Profile } from './Profile';

type Tab = 'game' | 'leaderboard' | 'shop' | 'profile';

export function GameDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('game');
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({ address });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header 
        address={address}
        balance={balance}
        onDisconnect={disconnect}
      />
      
      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex gap-4 border-b border-gray-700 mb-8">
          <button
            onClick={() => setActiveTab('game')}
            className={`px-6 py-3 font-bold text-lg transition-all duration-300 ${
              activeTab === 'game'
                ? 'text-green-400 border-b-4 border-green-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Play Game
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-6 py-3 font-bold text-lg transition-all duration-300 ${
              activeTab === 'leaderboard'
                ? 'text-blue-400 border-b-4 border-blue-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Leaderboard
          </button>
          <button
            onClick={() => setActiveTab('shop')}
            className={`px-6 py-3 font-bold text-lg transition-all duration-300 ${
              activeTab === 'shop'
                ? 'text-green-400 border-b-4 border-green-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Shop
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 font-bold text-lg transition-all duration-300 ${
              activeTab === 'profile'
                ? 'text-blue-400 border-b-4 border-blue-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Profile
          </button>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {activeTab === 'game' && <GameCanvas />}
          {activeTab === 'leaderboard' && <Leaderboard />}
          {activeTab === 'shop' && <Shop />}
          {activeTab === 'profile' && <Profile address={address} />}
        </div>
      </div>
    </div>
  );
}
