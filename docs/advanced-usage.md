# Advanced Usage Guide

Learn how to combine strategies and optimize your DAO's trading performance.

## Running Multiple Strategies

### Parallel Execution
Run multiple strategies simultaneously in different terminals:

```bash
# Terminal 1: Long-term accumulation
npm run dca

# Terminal 2: Passive income  
npm run yield

# Terminal 3: Dip buying
npm run hedge-fund

# Terminal 4: Steady profits
npm run arbitrage
```

### Using PM2 (Process Manager)
For production environments:

```bash
npm install -g pm2

# Start all strategies
pm2 start npm --name "dca" -- run dca
pm2 start npm --name "yield" -- run yield  
pm2 start npm --name "hedge-fund" -- run hedge-fund
pm2 start npm --name "arbitrage" -- run arbitrage

# Monitor all processes
pm2 monit

# Stop all
pm2 stop all
```

## Portfolio Allocation Examples

### Conservative Treasury (Low Risk)
```
Total: 100 SOL
├── 50 SOL (50%) → DCA Strategy
├── 30 SOL (30%) → Yield Optimizer
├── 15 SOL (15%) → Arbitrage Bot
└── 5 SOL (5%) → Reserve for gas
```

### Balanced Treasury (Medium Risk)
```
Total: 50 SOL
├── 20 SOL (40%) → ETF Rebalancer
├── 15 SOL (30%) → DCA Strategy
├── 10 SOL (20%) → Hedge Fund Bot
└── 5 SOL (10%) → Arbitrage Bot
```

### Aggressive Treasury (High Risk)
```
Total: 20 SOL
├── 8 SOL (40%) → Momentum Trader
├── 5 SOL (25%) → Market Maker
├── 4 SOL (20%) → ETF Rebalancer
├── 2 SOL (10%) → Hedge Fund Bot
└── 1 SOL (5%) → Reserve
```

## Strategy Customization

### DCA Strategy Tweaks
Modify `examples/dca-strategy.ts`:

```typescript
// Change investment frequency
cron.schedule('0 9 * * *', () => this.executeDCA()); // Daily at 9 AM
cron.schedule('0 9 * * 1', () => this.executeDCA()); // Weekly on Monday
cron.schedule('0 9 1 * *', () => this.executeDCA()); // Monthly on 1st

// Change investment amount
const amount = 0.5; // 0.5 SOL per investment
const amount = this.calculateDynamicAmount(); // Dynamic based on treasury
```

### Hedge Fund Bot Tweaks
Modify `examples/hedge-fund-bot.ts`:

```typescript
// Adjust dip threshold
if (rsi < 25) { // More aggressive (buy bigger dips)
if (rsi < 35) { // More conservative (buy smaller dips)

// Change position size
const positionSize = 0.2; // Smaller positions
const positionSize = 1.0; // Larger positions
```

### Momentum Trader Tweaks
Modify `examples/momentum-trader.ts`:

```typescript
// Adjust signal strength
if (signal.signal === 'BUY' && signal.strength > 80) { // More selective
if (signal.signal === 'BUY' && signal.strength > 60) { // More aggressive

// Change timeframe
setInterval(() => this.scanMomentum(), 1 * 60 * 1000); // 1 minute
setInterval(() => this.scanMomentum(), 5 * 60 * 1000); // 5 minutes
```

## Risk Management

### Position Limits
Add position limits to prevent overexposure:

```typescript
class RiskManager {
  private maxPositionPerToken = 5; // Max 5 SOL per token
  private maxTotalExposure = 50; // Max 50 SOL total

  async checkLimits(tokenMint: string, amount: number): Promise<boolean> {
    const currentPosition = await this.getCurrentPosition(tokenMint);
    const totalExposure = await this.getTotalExposure();
    
    return (currentPosition + amount <= this.maxPositionPerToken) &&
           (totalExposure + amount <= this.maxTotalExposure);
  }
}
```

### Stop Loss Implementation
Add stop losses to limit downside:

```typescript
class StopLossManager {
  private stopLossPercent = 0.15; // 15% stop loss

  async checkStopLoss(position: any) {
    const currentPrice = await this.getCurrentPrice(position.tokenMint);
    const pnlPercent = (currentPrice - position.entryPrice) / position.entryPrice;
    
    if (pnlPercent <= -this.stopLossPercent) {
      await this.executeSellOrder(position);
      console.log(`Stop loss triggered for ${position.symbol}`);
    }
  }
}
```

## Performance Tracking

### Simple Performance Logger
Add to any strategy:

```typescript
class PerformanceLogger {
  private trades: any[] = [];
  
  logTrade(trade: any) {
    this.trades.push({
      timestamp: new Date().toISOString(),
      strategy: trade.strategy,
      token: trade.token,
      type: trade.type, // 'BUY' or 'SELL'
      amount: trade.amount,
      price: trade.price,
      signature: trade.signature
    });
  }
  
  getDailyPnL(): number {
    const today = new Date().toISOString().split('T')[0];
    const todayTrades = this.trades.filter(t => 
      t.timestamp.startsWith(today)
    );
    
    // Calculate P&L from trades
    return todayTrades.reduce((pnl, trade) => {
      return trade.type === 'BUY' ? pnl - trade.amount : pnl + trade.amount;
    }, 0);
  }
}
```

## Environment Configuration

### Strategy-Specific Config
Create separate env files for different strategies:

**.env.conservative**
```bash
DAO_MINT=your_dao_mint
DELEGATE_PRIVATE_KEY=your_key
STRATEGY_MAX_POSITION=2
STRATEGY_RISK_LEVEL=LOW
```

**.env.aggressive**
```bash
DAO_MINT=your_dao_mint
DELEGATE_PRIVATE_KEY=your_key
STRATEGY_MAX_POSITION=10
STRATEGY_RISK_LEVEL=HIGH
```

Load specific config:
```bash
# Use conservative settings
cp .env.conservative .env && npm run dca

# Use aggressive settings  
cp .env.aggressive .env && npm run momentum
```

## Production Deployment

### Docker Setup
**Dockerfile**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
USER node
CMD ["npm", "start"]
```

**docker-compose.yml**
```yaml
version: '3.8'
services:
  dca-strategy:
    build: .
    command: npm run dca
    env_file: .env
    restart: unless-stopped
    
  arbitrage-bot:
    build: .
    command: npm run arbitrage  
    env_file: .env
    restart: unless-stopped
```

### Basic Monitoring
Simple health check script:

```typescript
// health-check.ts
export class HealthMonitor {
  async checkStrategies() {
    const strategies = ['dca', 'arbitrage', 'hedge-fund'];
    
    for (const strategy of strategies) {
      try {
        // Check if strategy is running and healthy
        const lastTrade = await this.getLastTrade(strategy);
        const timeSinceLastTrade = Date.now() - new Date(lastTrade.timestamp).getTime();
        
        if (timeSinceLastTrade > 24 * 60 * 60 * 1000) { // 24 hours
          console.log(`⚠️ ${strategy} hasn't traded in 24 hours`);
        }
      } catch (error) {
        console.log(`❌ ${strategy} health check failed:`, error.message);
      }
    }
  }
}

// Run health check every hour
setInterval(() => new HealthMonitor().checkStrategies(), 60 * 60 * 1000);
```

## Security Best Practices

### Wallet Security
- Use hardware wallets for large treasuries
- Rotate delegate keys regularly
- Monitor for unauthorized transactions
- Set up transaction alerts

### Code Security
```typescript
// Rate limiting
class SecurityManager {
  private lastTrade = 0;
  private minTradeInterval = 60000; // 1 minute minimum

  async rateLimitCheck(): Promise<boolean> {
    const now = Date.now();
    if (now - this.lastTrade < this.minTradeInterval) {
      console.log('Rate limited - too many trades');
      return false;
    }
    this.lastTrade = now;
    return true;
  }
}
```

### Environment Security
```bash
# Secure .env file permissions
chmod 600 .env

# Never commit .env files
echo ".env*" >> .gitignore
```

## Troubleshooting

### Common Issues
1. **Strategy stops working** → Check logs for errors
2. **No trades executing** → Verify market conditions and thresholds
3. **High gas costs** → Adjust trade frequency or size
4. **Slippage errors** → Increase slippage tolerance

### Debug Mode
Add debug logging to any strategy:

```typescript
const DEBUG = process.env.DEBUG === 'true';

function debugLog(message: string, data?: any) {
  if (DEBUG) {
    console.log(`[DEBUG] ${message}`, data || '');
  }
}

// Usage
debugLog('Checking RSI signal', { rsi, threshold });
```

Run with debug:
```bash
DEBUG=true npm run hedge-fund
```

This guide provides the foundation for advanced DAO treasury management. Remember to start simple and gradually add complexity as you gain experience! 🚀