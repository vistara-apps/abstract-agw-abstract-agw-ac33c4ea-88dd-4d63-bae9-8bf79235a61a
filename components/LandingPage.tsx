'use client';

import { useConnect, useAccount } from 'wagmi';
import { ArrowRightIcon, SparklesIcon, TrophyIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export function LandingPage() {
  const { connect, connectors, isPending } = useConnect();
  const { isConnecting } = useAccount();

  const handleConnect = () => {
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
            Froggy Runner
          </h1>
          <p className="text-2xl text-gray-300 mb-8">
            Leap, Risk, Earn: A Skill-Based Web3 Runner
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
            Navigate treacherous platforms, make split-second decisions, and earn cryptocurrency rewards on Abstract Testnet with seamless wallet integration.
          </p>
          
          <button
            onClick={handleConnect}
            disabled={isPending || isConnecting}
            className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
          >
            {isPending || isConnecting ? (
              <>
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                Connecting...
              </>
            ) : (
              <>
                Connect Wallet & Play
                <ArrowRightIcon className="w-6 h-6" />
              </>
            )}
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-green-500 transition-all duration-300">
            <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <SparklesIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-green-400">Dynamic Risk-Reward</h3>
            <p className="text-gray-300">
              70% traps, 30% safe platforms. Make split-second decisions to jump or risk sinking. Cash out early or risk it for higher multipliers!
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-all duration-300">
            <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <TrophyIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Skill-Based Leaderboard</h3>
            <p className="text-gray-300">
              Your skill in precise jumping and risk management drives your score. Compete on the leaderboard and prove your mastery!
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 hover:border-green-500 transition-all duration-300">
            <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <CurrencyDollarIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-green-400">Play-to-Earn</h3>
            <p className="text-gray-300">
              Pay entry fees in ETH, earn points, and climb the leaderboard for crypto rewards. Your time has tangible value!
            </p>
          </div>
        </div>

        {/* Additional Features */}
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-white">More Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-blue-400">NFT Customization</h4>
                <p className="text-gray-300">Purchase unique cosmetic skins for your toad using in-game currency. Express your style!</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrophyIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-green-400">Boost Packages</h4>
                <p className="text-gray-300">Temporary 2x/5x score multipliers for 24 hours. Gain strategic advantages when you need them!</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <CurrencyDollarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-blue-400">Season Pass</h4>
                <p className="text-gray-300">Monthly subscription with exclusive crazy levels, missile power-ups, and 5% trap reduction!</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-green-400">Gasless Transactions</h4>
                <p className="text-gray-300">Powered by Abstract&apos;s account abstraction. No gas fees for micro-transactions!</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-green-500 to-blue-500 rounded-lg p-12">
          <h2 className="text-4xl font-bold mb-4 text-white">Ready to Start Earning?</h2>
          <p className="text-xl text-white mb-8">
            Connect your Abstract wallet and start playing now!
          </p>
          <button
            onClick={handleConnect}
            disabled={isPending || isConnecting}
            className="bg-white hover:bg-gray-100 text-green-600 text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
          >
            {isPending || isConnecting ? (
              <>
                <div className="w-6 h-6 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                Connecting...
              </>
            ) : (
              <>
                Get Started
                <ArrowRightIcon className="w-6 h-6" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
