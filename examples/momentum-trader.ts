/**
 * Momentum Trading Strategy
 * 
 * Captures momentum in trending tokens using moving averages and RSI.
 * Buys tokens showing strong upward momentum, sells when momentum weakens.
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';

interface MomentumSignal {
  symbol: string;
  mint: string;
  signal: 'BUY' | 'SELL' | 'HOLD';
  strength: number; // 0-100
  price: number;
}

class MomentumTrader {
  private trader: DAOTradingSDK;
  private watchTokens = [
    { symbol: 'BONK', mint: TOKENS.BONK },
    { symbol: 'WIF', mint: TOKENS.WIF },
    { symbol: 'JUP', mint: TOKENS.JUP },
  ];

  constructor() {
    this.trader = DAOTradingSDK.fromEnv();
  }

  async start() {
    console.log('⚡ Starting Momentum Trader');
    console.log('Capturing trends using technical indicators...');
    
    // Scan for momentum every 2 minutes
    setInterval(() => this.scanMomentum(), 2 * 60 * 1000);
    await this.scanMomentum(); // Initial scan
  }

  private async scanMomentum() {
    for (const token of this.watchTokens) {
      try {
        const signal = await this.analyzeMomentum(token);
        
        if (signal.signal === 'BUY' && signal.strength > 70) {
          await this.buyToken(token, signal);
        } else if (signal.signal === 'SELL' && signal.strength > 70) {
          await this.sellToken(token, signal);
        }
      } catch (error) {
        console.error(`Error analyzing ${token.symbol}:`, error.message);
      }
    }
  }

  private async analyzeMomentum(token: any): Promise<MomentumSignal> {
    // Simulate technical analysis
    const price = this.getRandomPrice(token.symbol);
    const fastMA = price * (0.95 + Math.random() * 0.1); // Fast moving average
    const slowMA = price * (0.90 + Math.random() * 0.1); // Slow moving average
    const rsi = Math.random() * 100; // RSI indicator
    
    let signal: 'BUY' | 'SELL' | 'HOLD' = 'HOLD';
    let strength = 0;

    // Golden Cross + Strong RSI = BUY
    if (fastMA > slowMA && rsi > 60 && rsi < 80) {
      signal = 'BUY';
      strength = Math.min(95, (rsi - 50) * 2 + 50);
    }
    // Death Cross + Weak RSI = SELL
    else if (fastMA < slowMA && rsi < 40) {
      signal = 'SELL';
      strength = Math.min(95, (50 - rsi) * 2 + 50);
    }

    return {
      symbol: token.symbol,
      mint: token.mint,
      signal,
      strength,
      price,
    };
  }

  private async buyToken(token: any, signal: MomentumSignal) {
    console.log(`📈 Momentum BUY signal: ${token.symbol}`);
    console.log(`Strength: ${signal.strength.toFixed(1)}, Price: ${signal.price.toFixed(6)}`);

    try {
      const result = await this.trader.trade(
        TOKENS.SOL,
        token.mint,
        0.5, // Buy 0.5 SOL worth
        { slippageBps: 150 } // Higher slippage for momentum trades
      );

      console.log(`✅ Momentum buy executed: ${result.signature}`);
    } catch (error) {
      console.error(`❌ Momentum buy failed for ${token.symbol}:`, error.message);
    }
  }

  private async sellToken(token: any, signal: MomentumSignal) {
    console.log(`📉 Momentum SELL signal: ${token.symbol}`);
    console.log(`Strength: ${signal.strength.toFixed(1)}, Price: ${signal.price.toFixed(6)}`);

    try {
      // Simulate selling token amount (in reality, use actual balance)
      const tokenAmount = 1000; // Example: sell 1000 tokens
      
      const result = await this.trader.trade(
        token.mint,
        TOKENS.SOL,
        tokenAmount,
        { slippageBps: 150 }
      );

      console.log(`✅ Momentum sell executed: ${result.signature}`);
    } catch (error) {
      console.error(`❌ Momentum sell failed for ${token.symbol}:`, error.message);
    }
  }

  private getRandomPrice(symbol: string): number {
    const basePrices: { [key: string]: number } = {
      'BONK': 0.00001,
      'WIF': 0.001,
      'JUP': 0.5,
    };
    
    const basePrice = basePrices[symbol] || 1;
    return basePrice * (0.9 + Math.random() * 0.2); // ±10% variance
  }
}

// Start the momentum trader
new MomentumTrader().start();