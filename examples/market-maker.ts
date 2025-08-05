/**
 * Market Making Strategy
 * 
 * Provides liquidity by placing buy and sell orders around current market price.
 * Earns spreads while managing inventory risk.
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';

interface MarketOrder {
  id: string;
  symbol: string;
  mint: string;
  side: 'BUY' | 'SELL';
  price: number;
  quantity: number;
  status: 'PENDING' | 'FILLED';
}

class MarketMaker {
  private trader: DAOTradingSDK;
  private orders: MarketOrder[] = [];
  private tradingPairs = [
    { symbol: 'BONK', mint: TOKENS.BONK },
    { symbol: 'JUP', mint: TOKENS.JUP },
  ];

  constructor() {
    this.trader = DAOTradingSDK.fromEnv();
  }

  async start() {
    console.log('📊 Starting Market Maker');
    console.log('Providing liquidity and earning spreads...');
    
    // Place initial orders
    await this.placeOrders();
    
    // Refresh orders every 5 minutes
    setInterval(async () => {
      await this.refreshOrders();
    }, 5 * 60 * 1000);
  }

  private async placeOrders() {
    for (const pair of this.tradingPairs) {
      try {
        const midPrice = await this.getCurrentPrice(pair.mint);
        const spread = 0.02; // 2% spread
        
        // Place buy order (below market)
        const buyPrice = midPrice * (1 - spread / 2);
        this.createOrder(pair, 'BUY', buyPrice, 1000);
        
        // Place sell order (above market)
        const sellPrice = midPrice * (1 + spread / 2);
        this.createOrder(pair, 'SELL', sellPrice, 1000);
        
        console.log(`📋 Placed orders for ${pair.symbol}: Buy@${buyPrice.toFixed(6)}, Sell@${sellPrice.toFixed(6)}`);
      } catch (error) {
        console.error(`Error placing orders for ${pair.symbol}:`, error.message);
      }
    }
  }

  private createOrder(pair: any, side: 'BUY' | 'SELL', price: number, quantity: number) {
    const order: MarketOrder = {
      id: Date.now().toString() + Math.random().toString(),
      symbol: pair.symbol,
      mint: pair.mint,
      side,
      price,
      quantity,
      status: 'PENDING'
    };

    this.orders.push(order);
  }

  private async refreshOrders() {
    console.log('🔄 Refreshing market making orders...');
    
    // Check for filled orders
    await this.checkOrderFills();
    
    // Cancel old orders and place new ones
    this.orders = []; // Clear old orders
    await this.placeOrders();
  }

  private async checkOrderFills() {
    for (const order of this.orders) {
      if (order.status === 'FILLED') continue;

      // Simulate random order fills (10% chance)
      if (Math.random() < 0.1) {
        await this.fillOrder(order);
      }
    }
  }

  private async fillOrder(order: MarketOrder) {
    try {
      console.log(`🎯 Order filled: ${order.side} ${order.symbol} @ ${order.price}`);

      let result;
      if (order.side === 'BUY') {
        // Buy the token
        result = await this.trader.trade(
          TOKENS.SOL,
          order.mint,
          order.quantity * order.price, // SOL amount
          { slippageBps: 50 }
        );
      } else {
        // Sell the token
        result = await this.trader.trade(
          order.mint,
          TOKENS.SOL,
          order.quantity,
          { slippageBps: 50 }
        );
      }

      order.status = 'FILLED';
      console.log(`✅ Market making trade executed: ${result.signature}`);
      
    } catch (error) {
      console.error(`❌ Failed to fill order for ${order.symbol}:`, error.message);
    }
  }

  private async getCurrentPrice(mint: string): Promise<number> {
    // Simulate current market price
    const basePrices: { [key: string]: number } = {
      [TOKENS.BONK]: 0.00001,
      [TOKENS.JUP]: 0.5,
    };

    return basePrices[mint] || 0.1;
  }
}

// Start the market maker
new MarketMaker().start();