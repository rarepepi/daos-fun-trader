# Quick Start Guide

Get up and running with DAO treasury trading in minutes!

## Prerequisites

- Node.js 18+ installed
- A DAO with a mint address
- A delegate wallet authorized for the DAO
- Some SOL for transaction fees

## 1. Clone and Install

```bash
git clone <repository-url>
cd daos-fun-trader
npm install
```

## 2. Environment Setup

Create a `.env` file with your configuration:

```bash
# Required
DAO_MINT=your_dao_mint_address
DELEGATE_PRIVATE_KEY=your_delegate_private_key

# Optional
RPC_ENDPOINT=https://api.mainnet-beta.solana.com
```

### Private Key Formats

Your delegate private key can be in two formats:

**Array format (from Solana CLI):**
```bash
DELEGATE_PRIVATE_KEY=[1,2,3,4,5,6,7,8,9,10,...]
```

**Base58 format (from Phantom/other wallets):**
```bash
DELEGATE_PRIVATE_KEY=base58_private_key_string
```

## 3. Verify Setup

Test your configuration:
```bash
npm start
```

This runs basic examples and verifies your setup works correctly.

## 4. Choose Your Strategy

Run any automated trading strategy:

### 🤖 Hedge Fund Bot
```bash
npm run hedge-fund
```
Automatically buys dips using RSI indicators.

### 📈 DCA Strategy
```bash
npm run dca
```
Regular scheduled investments with dollar cost averaging.

### 🎯 Limit Price Bot
```bash
npm run limit-bot
```
Execute trades when tokens hit target prices.

### 🏦 ETF Rebalancer
```bash
npm run etf
```
Equal-weighted portfolio with weekly rebalancing.

### ⚡ Momentum Trader
```bash
npm run momentum
```
Follow trends using moving averages and momentum indicators.

### 🔄 Arbitrage Bot
```bash
npm run arbitrage
```
Detect and execute cross-DEX price differences.

### 🌾 Yield Optimizer
```bash
npm run yield
```
Automatically move funds to highest APY opportunities.

### 📊 Market Maker
```bash
npm run market-maker
```
Provide liquidity and earn bid/ask spreads.

## Common Issues

### "DELEGATE_NOT_AUTHORIZED"
Your delegate wallet must be authorized in the DAO settings.

### "Invalid DELEGATE_PRIVATE_KEY format"
Check your private key format (array or base58).

### "Insufficient balance"
Ensure your DAO treasury has enough tokens for trades.

## Security Tips

1. **Never share private keys**
2. **Start with small amounts**
3. **Monitor positions regularly**
4. **Keep delegate wallet secure**

## Next Steps

1. **Read documentation** in the `docs/` folder
2. **Start with simple strategies** like DCA
3. **Monitor performance** through console output
4. **Scale up** gradually as you gain confidence

Ready to start automated DAO treasury trading! 🚀