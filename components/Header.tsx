'use client';

import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  address: string | undefined;
  balance: any;
  onDisconnect: () => void;
}

export function Header({ address, balance, onDisconnect }: HeaderProps) {
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Froggy Runner
            </h1>
            <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Abstract Testnet
            </span>
          </div>

          <div className="flex items-center gap-6">
            {/* Balance Display */}
            <div className="bg-gray-700 px-4 py-2 rounded-lg">
              <div className="text-xs text-gray-400 mb-1">Balance</div>
              <div className="text-lg font-bold text-green-400">
                {balance ? `${parseFloat(balance.formatted).toFixed(4)} ETH` : '0.0000 ETH'}
              </div>
            </div>

            {/* Address Display */}
            <div className="bg-gray-700 px-4 py-2 rounded-lg">
              <div className="text-xs text-gray-400 mb-1">Wallet</div>
              <div className="text-lg font-bold text-white">
                {address ? formatAddress(address) : 'Not Connected'}
              </div>
            </div>

            {/* Disconnect Button */}
            <button
              onClick={onDisconnect}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-bold transition-all duration-300 flex items-center gap-2"
            >
              <ArrowRightOnRectangleIcon className="w-5 h-5" />
              Disconnect
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
