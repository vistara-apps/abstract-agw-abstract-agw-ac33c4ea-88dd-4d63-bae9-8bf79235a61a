'use client';

import { useState } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { PlayIcon, BanknotesIcon } from '@heroicons/react/24/outline';

export function GameCanvas() {
  const [entryFee, setEntryFee] = useState('0.002');
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle');
  const [score, setScore] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [jumps, setJumps] = useState(0);

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash });

  const handleStartGame = () => {
    // In production, this would call the smart contract
    // For demo, we'll simulate the game start
    setGameState('playing');
    setScore(0);
    setMultiplier(1);
    setJumps(0);
  };

  const handleJump = () => {
    if (gameState !== 'playing') return;

    const isSafe = Math.random() > 0.7; // 30% safe platforms
    
    if (isSafe) {
      const newJumps = jumps + 1;
      const newMultiplier = 1 + (newJumps * 0.5);
      const points = Math.floor(100 * newMultiplier);
      
      setJumps(newJumps);
      setMultiplier(newMultiplier);
      setScore(score + points);
    } else {
      setGameState('gameOver');
    }
  };

  const handleCashOut = () => {
    if (gameState !== 'playing') return;
    setGameState('gameOver');
  };

  const handlePlayAgain = () => {
    setGameState('idle');
    setScore(0);
    setMultiplier(1);
    setJumps(0);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Game Stats */}
      {gameState !== 'idle' && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-sm text-gray-400 mb-2">Score</div>
            <div className="text-3xl font-bold text-green-400">{score}</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-sm text-gray-400 mb-2">Multiplier</div>
            <div className="text-3xl font-bold text-blue-400">{multiplier.toFixed(1)}x</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-sm text-gray-400 mb-2">Jumps</div>
            <div className="text-3xl font-bold text-white">{jumps}</div>
          </div>
        </div>
      )}

      {/* Game Canvas */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden mb-8">
        <div className="aspect-video bg-gradient-to-b from-blue-900 to-blue-950 relative flex items-center justify-center">
          {gameState === 'idle' && (
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6 text-white">Ready to Play?</h2>
              <p className="text-xl text-gray-300 mb-8">Set your entry fee and start the game!</p>
              
              <div className="bg-gray-800 rounded-lg p-6 max-w-md mx-auto mb-6">
                <label className="block text-sm text-gray-400 mb-2">Entry Fee (ETH)</label>
                <input
                  type="number"
                  step="0.001"
                  min="0.002"
                  max="5"
                  value={entryFee}
                  onChange={(e) => setEntryFee(e.target.value)}
                  className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none text-lg"
                />
                <p className="text-xs text-gray-400 mt-2">Min: 0.002 ETH | Max: 5 ETH</p>
              </div>

              <button
                onClick={handleStartGame}
                disabled={isPending || isConfirming}
                className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3"
              >
                {isPending || isConfirming ? (
                  <>
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <PlayIcon className="w-6 h-6" />
                    Start Game
                  </>
                )}
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <div className="text-center">
              <div className="text-8xl mb-8 animate-bounce">🐸</div>
              <p className="text-2xl text-white mb-8">Make your move!</p>
              
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleJump}
                  className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Jump! 🦘
                </button>
                <button
                  onClick={handleCashOut}
                  className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
                >
                  <BanknotesIcon className="w-6 h-6" />
                  Cash Out
                </button>
              </div>
              
              <p className="text-sm text-gray-400 mt-6">
                70% chance of trap | 30% chance of safe platform
              </p>
            </div>
          )}

          {gameState === 'gameOver' && (
            <div className="text-center">
              <h2 className="text-5xl font-bold mb-6 text-white">Game Over!</h2>
              <div className="bg-gray-800 rounded-lg p-8 max-w-md mx-auto mb-8">
                <div className="text-sm text-gray-400 mb-2">Final Score</div>
                <div className="text-6xl font-bold text-green-400 mb-4">{score}</div>
                <div className="text-sm text-gray-400 mb-2">Final Multiplier</div>
                <div className="text-3xl font-bold text-blue-400">{multiplier.toFixed(1)}x</div>
              </div>
              
              <button
                onClick={handlePlayAgain}
                className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold px-12 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Game Info */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4 text-white">How to Play</h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">1.</span>
            <span>Set your entry fee (0.002 - 5 ETH) and start the game</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">2.</span>
            <span>Jump to the next platform or cash out with your current multiplier</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">3.</span>
            <span>Each successful jump increases your multiplier by 0.5x</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">4.</span>
            <span>70% of platforms are traps - land on one and you lose!</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-400 font-bold">5.</span>
            <span>Cash out anytime to secure your score and multiplier</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
