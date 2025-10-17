# Froggy Runner - Abstract AGW dApp

A skill-based Web3 endless runner game built on Abstract Testnet with Abstract Global Wallet (AGW) integration.

## Features

- **Dynamic Risk-Reward Gameplay**: Navigate platforms with 70% traps and 30% safe zones
- **Skill-Based Progression**: Leaderboard rankings based on player skill
- **Play-to-Earn**: Entry fees in ETH with crypto rewards
- **NFT Customization**: Purchase unique cosmetic skins for your frog
- **Boost Packages**: Temporary score multipliers (2x/5x for 24 hours)
- **Season Pass**: Monthly subscription with exclusive content
- **Abstract Global Wallet**: Seamless onboarding with social login and gasless transactions

## Tech Stack

- Next.js 15 with App Router
- React 19
- Abstract Global Wallet (AGW) integration
- Wagmi v2 & Viem v2
- Tailwind CSS
- TypeScript
- Abstract Testnet (Chain ID: 11124)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Abstract Testnet Details

- Chain ID: 11124
- RPC: https://api.testnet.abs.xyz
- Block Explorer: https://explorer.testnet.abs.xyz

## Game Mechanics

1. **Entry Fee**: Pay 0.002-5 ETH to start a round
2. **Jump or Cash Out**: Each successful jump increases your multiplier by 0.5x
3. **Risk Management**: 70% chance of hitting a trap, 30% chance of safe platform
4. **Score Calculation**: Points = 100 × Current Multiplier
5. **Leaderboard**: Compete globally based on highest score

## Monetization

- Entry fees (0.002-5 ETH per round)
- In-game coin purchases ($1-$20 USD)
- NFT cosmetic skins (500-1000 coins)
- Boost packages ($10 for 2x, $49 for 5x)
- Season Pass (£20/month)

## License

MIT
