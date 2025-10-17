'use client';

import { UserIcon, TrophyIcon, ChartBarIcon } from '@heroicons/react/24/outline';

interface ProfileProps {
  address: string | undefined;
}

export function Profile({ address }: ProfileProps) {
  // Mock data - in production, fetch from backend API
  const profileData = {
    username: address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Anonymous',
    gamesPlayed: 42,
    highestScore: 8500,
    totalEarnings: '0.125 ETH',
    currentRank: 15,
    ownedSkins: ['Golden Frog', 'Ninja Frog'],
    activeBoosts: [],
    seasonPassActive: false,
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-8 mb-8">
        <div className="flex items-center gap-6">
          <div className="bg-white rounded-full p-6">
            <UserIcon className="w-16 h-16 text-gray-900" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{profileData.username}</h2>
            <p className="text-white text-lg">Rank #{profileData.currentRank} on Leaderboard</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Games Played</div>
          <div className="text-3xl font-bold text-white">{profileData.gamesPlayed}</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Highest Score</div>
          <div className="text-3xl font-bold text-green-400">{profileData.highestScore.toLocaleString()}</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Total Earnings</div>
          <div className="text-3xl font-bold text-blue-400">{profileData.totalEarnings}</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Global Rank</div>
          <div className="text-3xl font-bold text-white">#{profileData.currentRank}</div>
        </div>
      </div>

      {/* Owned Skins */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <TrophyIcon className="w-6 h-6 text-green-400" />
          <h3 className="text-2xl font-bold text-white">Owned Skins</h3>
        </div>
        {profileData.ownedSkins.length > 0 ? (
          <div className="grid md:grid-cols-3 gap-4">
            {profileData.ownedSkins.map((skin, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-lg p-6 text-center border border-gray-600"
              >
                <div className="text-6xl mb-3">🐸</div>
                <div className="text-lg font-bold text-white">{skin}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No skins owned yet. Visit the shop to purchase!</p>
        )}
      </div>

      {/* Active Boosts */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <ChartBarIcon className="w-6 h-6 text-blue-400" />
          <h3 className="text-2xl font-bold text-white">Active Boosts</h3>
        </div>
        {profileData.activeBoosts.length > 0 ? (
          <div className="space-y-4">
            {profileData.activeBoosts.map((boost: any, index: number) => (
              <div
                key={index}
                className="bg-gray-700 rounded-lg p-4 flex items-center justify-between"
              >
                <div>
                  <div className="text-lg font-bold text-white">{boost.name}</div>
                  <div className="text-sm text-gray-400">Expires in {boost.timeLeft}</div>
                </div>
                <div className="text-2xl font-bold text-blue-400">{boost.multiplier}x</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">No active boosts. Purchase boosts from the shop!</p>
        )}
      </div>

      {/* Season Pass Status */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h3 className="text-2xl font-bold text-white mb-4">Season Pass</h3>
        {profileData.seasonPassActive ? (
          <div className="bg-green-500 rounded-lg p-6 text-white">
            <div className="text-xl font-bold mb-2">✓ Active</div>
            <p>Enjoy exclusive levels, missiles, and reduced trap frequency!</p>
          </div>
        ) : (
          <div className="bg-gray-700 rounded-lg p-6">
            <p className="text-gray-300 mb-4">
              Unlock exclusive content with the Season Pass!
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-lg transition-all duration-300">
              Subscribe for £20/month
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
