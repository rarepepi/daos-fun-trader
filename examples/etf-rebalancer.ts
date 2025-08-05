/**
 * Equal Weighted ETF Rebalancer
 * 
 * Maintains equal weights across multiple tokens with automatic rebalancing.
 * Rebalances weekly to keep all tokens at target allocation.
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';
import cron from 'node-cron';

interface ETFToken {
  symbol: string;
  mint: string;
  targetWeight: number; // Equal weight percentage
  currentValue: number; // Current value in SOL
}

class ETFRebalancer {
  private trader: DAOTradingSDK;
  private tokens: ETFToken[] = [
    { symbol: 'BONK', mint: TOKENS.BONK, targetWeight: 25, currentValue: 0 },
    { symbol: 'JUP', mint: TOKENS.JUP, targetWeight: 25, currentValue: 0 },
    { symbol: 'RAY', mint: TOKENS.RAY, targetWeight: 25, currentValue: 0 },
    { symbol: 'ORCA', mint: TOKENS.ORCA, targetWeight: 25, currentValue: 0 },
  ];

  constructor() {
    this.trader = DAOTradingSDK.fromEnv();
  }

  async start() {
    console.log('🏦 Starting ETF Rebalancer');
    console.log('Equal weight portfolio with weekly rebalancing');
    
    // Schedule weekly rebalancing (Mondays at 10 AM)
    cron.schedule('0 10 * * 1', () => this.rebalancePortfolio());
    
    // Execute initial rebalancing for demo
    await this.rebalancePortfolio();
  }

  private async rebalancePortfolio() {
    console.log('🔄 Starting portfolio rebalancing...');

    try {
      // Calculate current portfolio value
      const totalValue = await this.calculateTotalValue();
      console.log(`Total portfolio value: ${totalValue.toFixed(4)} SOL`);

      // Rebalance each token to target weight
      for (const token of this.tokens) {
        const targetValue = totalValue * (token.targetWeight / 100);
        const difference = targetValue - token.currentValue;

        if (Math.abs(difference) > 0.01) { // Only rebalance if significant difference
          await this.rebalanceToken(token, difference);
        }
      }

      console.log('✅ Portfolio rebalancing completed');
    } catch (error) {
      console.error('❌ Rebalancing failed:', error.message);
    }
  }

  private async rebalanceToken(token: ETFToken, difference: number) {
    try {
      if (difference > 0) {
        // Need to buy more of this token
        console.log(`📈 Buying ${Math.abs(difference).toFixed(4)} SOL worth of ${token.symbol}`);
        
        const result = await this.trader.trade(
          TOKENS.SOL,
          token.mint,
          Math.abs(difference),
          { slippageBps: 100 }
        );

        console.log(`✅ Bought ${token.symbol}: ${result.signature}`);
      } else {
        // Need to sell some of this token
        console.log(`📉 Selling ${Math.abs(difference).toFixed(4)} SOL worth of ${token.symbol}`);
        
        // Convert SOL amount to token amount (simplified)
        const tokenAmount = Math.abs(difference) / 0.1; // Assume 0.1 SOL per token
        
        const result = await this.trader.trade(
          token.mint,
          TOKENS.SOL,
          tokenAmount,
          { slippageBps: 100 }
        );

        console.log(`✅ Sold ${token.symbol}: ${result.signature}`);
      }

      // Update current value
      token.currentValue += difference;
      
    } catch (error) {
      console.error(`❌ Failed to rebalance ${token.symbol}:`, error.message);
    }
  }

  private async calculateTotalValue(): Promise<number> {
    // Simulate portfolio value calculation
    // In reality, you'd fetch actual token balances and prices
    let total = 0;
    
    for (const token of this.tokens) {
      token.currentValue = Math.random() * 2 + 0.5; // Simulate 0.5-2.5 SOL per token
      total += token.currentValue;
    }
    
    return total;
  }
}

// Start the ETF rebalancer
new ETFRebalancer().start();