'use client';

import { useAccount } from 'wagmi';
import { LandingPage } from '@/components/LandingPage';
import { GameDashboard } from '@/components/GameDashboard';

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <main className="min-h-screen bg-gray-900">
      {!isConnected ? <LandingPage /> : <GameDashboard />}
    </main>
  );
}
