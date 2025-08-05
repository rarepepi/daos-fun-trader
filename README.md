# DAO Fun Trader 🚀

**Comprehensive examples for DAO treasury trading strategies using the DAOS API**

This repository showcases advanced trading strategies that DAOs can implement to manage their treasuries programmatically. All examples use the `@daos/trading-sdk` to execute secure, automated trades while maintaining full control over private keys.

## 🎯 Trading Strategies

### 1. 🤖 Automated Hedge Fund (Dip Buying)
**File:** `examples/hedge-fund-bot.ts`

An intelligent bot that monitors market conditions and automatically buys dips when tokens fall below certain thresholds. Features:
- RSI-based oversold detection
- Multiple timeframe analysis
- Risk management with position sizing
- Configurable dip thresholds

**Run:** `npm run hedge-fund`

### 2. 📈 Dollar Cost Averaging (DCA)
**File:** `examples/dca-strategy.ts`

Systematic investment strategy that buys a fixed dollar amount of tokens at regular intervals. Features:
- Scheduled purchases (daily/weekly/monthly)
- Multiple token support
- Cost basis tracking
- Automatic rebalancing

**Run:** `npm run dca`

### 3. 🎯 Limit Price Bot
**File:** `examples/limit-price-bot.ts`

Advanced limit order system that executes trades when target prices are reached. Features:
- Multiple limit orders
- Take profit and stop loss
- Price monitoring
- Order book management

**Run:** `npm run limit-bot`

### 4. 🏦 Equal Weighted ETF Rebalancer
**File:** `examples/etf-rebalancer.ts`

Maintains an equal-weighted portfolio of tokens with weekly rebalancing. Features:
- Automatic rebalancing
- Drift monitoring
- Portfolio analytics
- Dynamic weight adjustments

**Run:** `npm run etf`

### 5. ⚡ Momentum Trading Bot
**File:** `examples/momentum-trader.ts`

Captures momentum in trending tokens using technical indicators. Features:
- Moving average crossovers
- Momentum scoring
- Trend detection
- Risk-adjusted position sizing

**Run:** `npm run momentum`

### 6. 🔄 Cross-DEX Arbitrage Bot
**File:** `examples/arbitrage-bot.ts`

Detects and executes arbitrage opportunities across different DEXes. Features:
- Real-time price monitoring
- Profitability calculations
- Gas fee optimization
- Multi-hop arbitrage

**Run:** `npm run arbitrage`

### 7. 🌾 Yield Optimization Strategy
**File:** `examples/yield-optimizer.ts`

Automatically moves funds to the highest yielding opportunities. Features:
- Yield monitoring across protocols
- Risk-adjusted returns
- Automatic migrations
- Performance tracking

**Run:** `npm run yield`

### 8. 📊 Market Making Bot
**File:** `examples/market-maker.ts`

Provides liquidity and earns spreads by placing buy/sell orders. Features:
- Dynamic spread calculation
- Inventory management
- Risk controls
- PnL tracking

**Run:** `npm run market-maker`

## 🔧 Setup

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Environment Configuration

Create a `.env` file:

```env
# Required for all strategies
DAO_MINT=your_dao_mint_address
DELEGATE_PRIVATE_KEY=your_delegate_private_key

# Optional configuration
RPC_ENDPOINT=https://api.mainnet-beta.solana.com
JUPITER_API_URL=https://quote-api.jup.ag/v6

# Strategy-specific settings
HEDGE_FUND_MIN_DIP_PERCENT=5
DCA_AMOUNT_USD=100
DCA_FREQUENCY=daily
ETF_REBALANCE_THRESHOLD=0.05
MOMENTUM_LOOKBACK_DAYS=14
ARBITRAGE_MIN_PROFIT_USD=10
```

### 3. Private Key Setup

Your delegate private key can be in two formats:

**Array format:**
```env
DELEGATE_PRIVATE_KEY=[1,2,3,4,5,...]
```

**Base58 format:**
```env
DELEGATE_PRIVATE_KEY=your_base58_private_key
```

### 4. DAO Authorization

Ensure your delegate wallet is authorized for the DAO before running any strategies.

## 📚 Documentation

Each strategy has detailed documentation in the `docs/` folder:

- [Hedge Fund Strategy](docs/hedge-fund.md)
- [DCA Strategy](docs/dca-strategy.md)
- [Limit Order Bot](docs/limit-bot.md)
- [ETF Rebalancer](docs/etf-rebalancer.md)
- [Momentum Trading](docs/momentum-trader.md)
- [Arbitrage Bot](docs/arbitrage-bot.md)
- [Yield Optimizer](docs/yield-optimizer.md)
- [Market Maker](docs/market-maker.md)

## 🚀 Quick Start

1. **Simple Trade Example:**
```typescript
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';

const trader = DAOTradingSDK.fromEnv();

// Trade 0.1 SOL for USDC
const result = await trader.trade(
  TOKENS.SOL,
  TOKENS.USDC,
  0.1,
  { slippageBps: 50 }
);

console.log('Transaction:', result.signature);
```

2. **Run a Strategy:**
```bash
npm run hedge-fund
```

3. **Monitor Results:**
All strategies include comprehensive logging and can be monitored in real-time.

## 🔒 Security Features

- **Private Key Control:** Your keys never leave your environment
- **Authorization Required:** Delegate must be authorized for the DAO
- **Transaction Signing:** You control all transaction signing
- **Validation:** Built-in authorization and parameter validation
- **Error Handling:** Comprehensive error handling and retry logic

## ⚙️ Configuration

Each strategy is highly configurable through environment variables and configuration files. See individual strategy documentation for detailed configuration options.

## 📊 Performance Tracking

All strategies include:
- Trade execution logs
- Performance metrics
- PnL tracking
- Risk analytics
- Portfolio monitoring

## 🛡️ Risk Management

Built-in risk management features:
- Position size limits
- Stop loss mechanisms
- Slippage protection
- Balance validation
- Emergency stops

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Add comprehensive tests
4. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

- [GitHub Issues](https://github.com/your-repo/issues)
- [DAOS Documentation](https://docs.daos.fun)
- [Discord Community](https://discord.gg/daos)

---

**⚠️ Disclaimer:** These examples are for educational purposes. Always test with small amounts first and understand the risks involved in automated trading. Past performance does not guarantee future results.