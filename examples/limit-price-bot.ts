/**
 * Limit Price Trading Bot
 * 
 * Sets buy/sell orders at specific prices and executes when reached.
 * Simple limit order system with take profit and stop loss.
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';

interface LimitOrder {
  id: string;
  symbol: string;
  mint: string;
  targetPrice: number;
  quantity: number;
  type: 'BUY' | 'SELL';
  status: 'PENDING' | 'FILLED';
}

class LimitPriceBot {
  private trader: DAOTradingSDK;
  private orders: LimitOrder[] = [];

  constructor() {
    this.trader = DAOTradingSDK.fromEnv();
  }

  async start() {
    console.log('🎯 Starting Limit Price Bot');
    
    // Create some example orders
    this.createOrder('BONK', TOKENS.BONK, 0.00001, 1000000, 'BUY');
    this.createOrder('JUP', TOKENS.JUP, 0.3, 10, 'BUY');
    
    // Monitor prices every 30 seconds
    setInterval(() => this.checkOrders(), 30000);
  }

  createOrder(symbol: string, mint: string, targetPrice: number, quantity: number, type: 'BUY' | 'SELL') {
    const order: LimitOrder = {
      id: Date.now().toString(),
      symbol,
      mint,
      targetPrice,
      quantity,
      type,
      status: 'PENDING'
    };

    this.orders.push(order);
    console.log(`📋 Created ${type} order: ${symbol} at ${targetPrice}`);
  }

  async checkOrders() {
    for (const order of this.orders) {
      if (order.status === 'FILLED') continue;

      const currentPrice = await this.getCurrentPrice(order.mint);
      const shouldExecute = (
        (order.type === 'BUY' && currentPrice <= order.targetPrice) ||
        (order.type === 'SELL' && currentPrice >= order.targetPrice)
      );

      if (shouldExecute) {
        await this.executeOrder(order);
      }
    }
  }

  async executeOrder(order: LimitOrder) {
    try {
      console.log(`🚀 Executing ${order.type} order for ${order.symbol}`);

      let result;
      if (order.type === 'BUY') {
        result = await this.trader.trade(
          TOKENS.SOL,
          order.mint,
          order.quantity,
          { slippageBps: 100 }
        );
      } else {
        result = await this.trader.trade(
          order.mint,
          TOKENS.SOL,
          order.quantity,
          { slippageBps: 100 }
        );
      }

      order.status = 'FILLED';
      console.log(`✅ Order filled: ${order.symbol} - ${result.signature}`);
      
    } catch (error) {
      console.error(`❌ Order failed: ${order.symbol}`, error.message);
    }
  }

  async getCurrentPrice(mint: string): Promise<number> {
    // Simulate current price - in reality, fetch from price APIs
    return Math.random() * 0.1 + 0.05;
  }
}

// Start the bot
new LimitPriceBot().start();

