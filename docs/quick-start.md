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

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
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

Test your configuration with a simple trade:
```bash
npm start
```

This will run basic examples and verify your setup is working correctly.

## 4. Choose Your Strategy

Run any of the automated trading strategies:

### 🤖 Hedge Fund (Dip Buying)
```bash
npm run hedge-fund
```
Automatically buys dips when tokens fall below technical thresholds.

### 📈 Dollar Cost Averaging
```bash
npm run dca
```
Systematically invests fixed amounts at regular intervals.

### 🎯 Limit Orders
```bash
npm run limit-bot
```
Advanced limit order system with take profit and stop loss.

### 🏦 ETF Rebalancing
```bash
npm run etf
```
Maintains equal-weighted portfolio with automatic rebalancing.

### ⚡ Momentum Trading
```bash
npm run momentum
```
Captures trends using technical indicators and momentum.

### 🔄 Arbitrage
```bash
npm run arbitrage
```
Detects and executes cross-DEX arbitrage opportunities.

### 🌾 Yield Optimization
```bash
npm run yield
```
Automatically moves funds to highest yielding opportunities.

### 📊 Market Making
```bash
npm run market-maker
```
Provides liquidity and earns spreads between bid/ask.

## 5. Monitor and Manage

Each strategy creates log files and data files to track performance:
- `*-history.json` - Trading history
- `*-positions.json` - Current positions
- `*-data.json` - Strategy-specific data

## Common Issues

### "DELEGATE_NOT_AUTHORIZED"
Your delegate wallet must be authorized in the DAO settings before it can trade.

### "Invalid DELEGATE_PRIVATE_KEY format"
Check that your private key is in the correct format (array or base58).

### "Insufficient balance"
Ensure your DAO treasury has sufficient tokens for the intended trades.

### "Quote failed"
Token pair may have insufficient liquidity or the token addresses may be incorrect.

## Security Best Practices

1. **Never share your private keys**
2. **Start with small amounts** to test strategies
3. **Monitor positions regularly**
4. **Set appropriate risk limits**
5. **Keep your delegate wallet secure**

## Getting Help

- Check the troubleshooting section in each strategy's documentation
- Review the error messages for specific guidance
- Ensure your DAO delegate permissions are correctly configured
- Verify you have sufficient SOL for transaction fees

## Next Steps

1. **Read strategy-specific documentation** in the `docs/` folder
2. **Customize parameters** in your `.env` file
3. **Set up monitoring** for your active strategies
4. **Review performance** using the generated data files

Ready to start automated DAO treasury trading! 🚀