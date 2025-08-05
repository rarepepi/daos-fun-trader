/**
 * Dollar Cost Averaging (DCA) Strategy
 * 
 * Systematically invests fixed amounts into tokens at regular intervals.
 * Helps reduce volatility impact by spreading purchases over time.
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';
import cron from 'node-cron';

interface DCAConfig {
  amountSOL: number;
  frequency: string;
  tokens: { symbol: string; mint: string; percent: number }[];
}

class DCAStrategy {
  private trader: DAOTradingSDK;
  private config: DCAConfig;

  constructor() {
    this.trader = DAOTradingSDK.fromEnv();
    this.config = {
      amountSOL: 0.5, // Invest 0.5 SOL each time
      frequency: '0 10 * * 1', // Every Monday at 10 AM
      tokens: [
        { symbol: 'BONK', mint: TOKENS.BONK, percent: 40 },
        { symbol: 'JUP', mint: TOKENS.JUP, percent: 30 },
        { symbol: 'RAY', mint: TOKENS.RAY, percent: 30 },
      ],
    };
  }

  async start() {
    console.log('📈 Starting DCA Strategy');
    console.log(`Investing ${this.config.amountSOL} SOL weekly`);
    
    // Schedule weekly investments
    cron.schedule(this.config.frequency, () => this.executeDCA());
    
    // Execute once immediately for demo
    await this.executeDCA();
  }

  private async executeDCA() {
    console.log('💰 Executing DCA purchases...');

    for (const token of this.config.tokens) {
      const amount = this.config.amountSOL * (token.percent / 100);
      
      try {
        const result = await this.trader.trade(
          TOKENS.SOL,
          token.mint,
          amount,
          { slippageBps: 100 }
        );

        console.log(`✅ Bought ${token.symbol}: ${amount.toFixed(3)} SOL`);
        console.log(`   TX: ${result.signature}`);
        
      } catch (error) {
        console.error(`❌ Failed to buy ${token.symbol}:`, error.message);
      }
    }
  }


}

// Start the DCA strategy
new DCAStrategy().start();