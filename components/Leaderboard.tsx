'use client';

import { TrophyIcon } from '@heroicons/react/24/outline';

interface LeaderboardEntry {
  rank: number;
  address: string;
  score: number;
  multiplier: number;
  timestamp: string;
}

export function Leaderboard() {
  // Mock data - in production, fetch from backend API
  const leaderboardData: LeaderboardEntry[] = [
    { rank: 1, address: '0x1234...5678', score: 15000, multiplier: 8.5, timestamp: '2024-01-15' },
    { rank: 2, address: '0xabcd...efgh', score: 12500, multiplier: 7.0, timestamp: '2024-01-15' },
    { rank: 3, address: '0x9876...5432', score: 10000, multiplier: 6.5, timestamp: '2024-01-14' },
    { rank: 4, address: '0xfedc...ba98', score: 8500, multiplier: 5.5, timestamp: '2024-01-14' },
    { rank: 5, address: '0x1111...2222', score: 7000, multiplier: 5.0, timestamp: '2024-01-13' },
  ];

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-400';
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500';
    if (rank === 2) return 'bg-gray-400';
    if (rank === 3) return 'bg-orange-500';
    return 'bg-gray-600';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6">
          <div className="flex items-center gap-3">
            <TrophyIcon className="w-8 h-8 text-white" />
            <h2 className="text-3xl font-bold text-white">Global Leaderboard</h2>
          </div>
          <p className="text-white mt-2">Top players ranked by highest score</p>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-4 text-gray-400 font-bold">Rank</th>
                  <th className="text-left py-4 px-4 text-gray-400 font-bold">Player</th>
                  <th className="text-right py-4 px-4 text-gray-400 font-bold">Score</th>
                  <th className="text-right py-4 px-4 text-gray-400 font-bold">Multiplier</th>
                  <th className="text-right py-4 px-4 text-gray-400 font-bold">Date</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((entry) => (
                  <tr
                    key={entry.rank}
                    className="border-b border-gray-700 hover:bg-gray-700 transition-colors duration-200"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`${getRankBg(entry.rank)} w-8 h-8 rounded-full flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">{entry.rank}</span>
                        </div>
                        {entry.rank <= 3 && (
                          <TrophyIcon className={`w-5 h-5 ${getRankColor(entry.rank)}`} />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-white font-mono">{entry.address}</span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-green-400 font-bold text-lg">
                        {entry.score.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-blue-400 font-bold">
                        {entry.multiplier.toFixed(1)}x
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className="text-gray-400">{entry.timestamp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Total Players</div>
          <div className="text-3xl font-bold text-white">1,247</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Total Games Played</div>
          <div className="text-3xl font-bold text-green-400">8,932</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-sm text-gray-400 mb-2">Prize Pool</div>
          <div className="text-3xl font-bold text-blue-400">12.5 ETH</div>
        </div>
      </div>
    </div>
  );
}
