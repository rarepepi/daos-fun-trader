/**
 * DAO Treasury Trading Examples
 * 
 * This file demonstrates various trading strategies that DAOs can implement
 * to manage their treasuries programmatically using the DAOS API.
 * 
 * Run specific strategies using npm scripts:
 * - npm run hedge-fund    - Automated dip buying
 * - npm run dca          - Dollar cost averaging
 * - npm run limit-bot    - Limit order trading
 * - npm run etf          - Equal weighted ETF rebalancing
 * - npm run momentum     - Momentum trading
 * - npm run arbitrage    - Cross-DEX arbitrage
 * - npm run yield        - Yield optimization
 * - npm run market-maker - Market making
 */

import 'dotenv/config';
import { DAOTradingSDK, TOKENS } from '@daos/trading-sdk';
import chalk from 'chalk';

async function demonstrateBasicTrading() {
  console.log(chalk.blue('🚀 DAO Treasury Trading Examples'));
  console.log(chalk.gray('=====================================\n'));

  try {
    const trader = DAOTradingSDK.fromEnv();

    // Example 1: Simple Trade
    console.log(chalk.blue('📈 Example 1: Simple Trade'));
    console.log(chalk.gray('Trading 0.01 SOL for USDC with 0.5% slippage\n'));

    const result = await trader.trade(
      TOKENS.SOL,   
      TOKENS.USDC,  
      0.01,
      {
        slippageBps: 50,
      }
    );

    console.log(chalk.green('✅ Trade completed successfully!'));
    console.log(chalk.gray(`Transaction signature: ${result.signature}`));
    console.log(chalk.gray(`Input: ${result.quote.inAmount} SOL`));
    console.log(chalk.gray(`Output: ${result.quote.outAmount} USDC`));
    console.log(chalk.gray(`Price Impact: ${result.quote.priceImpactPct}%\n`));

    // Example 2: Get Quote First
    console.log(chalk.blue('📊 Example 2: Get Quote Before Trading'));
    console.log(chalk.gray('Getting quote for 0.1 SOL → BONK\n'));

    const quote = await trader.getQuote(TOKENS.SOL, TOKENS.BONK, 0.1, 100);
    
    console.log(chalk.yellow('💡 Quote received:'));
    console.log(chalk.gray(`Input: ${quote.inAmount} SOL`));
    console.log(chalk.gray(`Output: ${quote.outAmount} BONK`));
    console.log(chalk.gray(`Price Impact: ${quote.priceImpactPct}%`));
    console.log(chalk.gray(`Route: ${quote.quoteResponse?.routePlan?.length || 1} steps\n`));

    // Example 3: Step-by-step Trading
    console.log(chalk.blue('🔧 Example 3: Step-by-step Trading Process'));
    console.log(chalk.gray('Building and signing transaction manually\n'));

    const swapResult = await trader.performSwap(quote);
    console.log(chalk.yellow('💡 Transaction built, ready for signing'));
    console.log(chalk.gray(`Transaction data size: ${swapResult.data?.length || 0} bytes\n`));

    // In a real scenario, you would sign the transaction here
    console.log(chalk.gray('Note: In production, sign the transaction before executing\n'));

    // Display available strategies
    console.log(chalk.blue('🎯 Available Trading Strategies:'));
    console.log(chalk.gray('=====================================\n'));

    const strategies = [
      { 
        name: '🤖 Hedge Fund Bot', 
        command: 'npm run hedge-fund',
        description: 'Automatically buys dips using RSI and technical analysis'
      },
      { 
        name: '📈 DCA Strategy', 
        command: 'npm run dca',
        description: 'Dollar cost averaging with scheduled investments'
      },
      { 
        name: '🎯 Limit Order Bot', 
        command: 'npm run limit-bot',
        description: 'Advanced limit orders with take profit and stop loss'
      },
      { 
        name: '🏦 ETF Rebalancer', 
        command: 'npm run etf',
        description: 'Equal weighted portfolio with weekly rebalancing'
      },
      { 
        name: '⚡ Momentum Trader', 
        command: 'npm run momentum',
        description: 'Captures trends using moving averages and momentum'
      },
      { 
        name: '🔄 Arbitrage Bot', 
        command: 'npm run arbitrage',
        description: 'Cross-DEX arbitrage opportunity detection and execution'
      },
      { 
        name: '🌾 Yield Optimizer', 
        command: 'npm run yield',
        description: 'Automatically moves funds to highest yielding opportunities'
      },
      { 
        name: '📊 Market Maker', 
        command: 'npm run market-maker',
        description: 'Provides liquidity and earns spreads'
      },
    ];

    strategies.forEach((strategy, index) => {
      console.log(chalk.white(`${index + 1}. ${strategy.name}`));
      console.log(chalk.gray(`   Command: ${strategy.command}`));
      console.log(chalk.gray(`   Description: ${strategy.description}\n`));
    });

    console.log(chalk.blue('📚 Getting Started:'));
    console.log(chalk.gray('1. Copy .env.example to .env'));
    console.log(chalk.gray('2. Fill in your DAO_MINT and DELEGATE_PRIVATE_KEY'));
    console.log(chalk.gray('3. Ensure your delegate is authorized for the DAO'));
    console.log(chalk.gray('4. Run any strategy using the commands above\n'));

    console.log(chalk.green('🎉 Ready to start automated DAO treasury trading!'));

  } catch (error) {
    console.error(chalk.red('\n❌ Error in trading demonstration:'));
    
    if (error instanceof Error) {
      if (error.message.includes('DELEGATE_NOT_AUTHORIZED')) {
        console.error(chalk.red('Your delegate wallet is not authorized for this DAO.'));
        console.error(chalk.yellow('Please ensure your delegate is properly authorized before trading.'));
      } else if (error.message.includes('Invalid DELEGATE_PRIVATE_KEY')) {
        console.error(chalk.red('Invalid private key format.'));
        console.error(chalk.yellow('Please check your DELEGATE_PRIVATE_KEY in the .env file.'));
        console.error(chalk.gray('Format: [1,2,3,...] or base58 string'));
      } else {
        console.error(chalk.red(error.message));
      }
    } else {
      console.error(chalk.red('Unknown error occurred'));
    }
    
    console.log(chalk.blue('\n🔧 Troubleshooting:'));
    console.log(chalk.gray('1. Check your .env file configuration'));
    console.log(chalk.gray('2. Verify DAO mint address is correct'));
    console.log(chalk.gray('3. Ensure delegate wallet has sufficient SOL for gas'));
    console.log(chalk.gray('4. Confirm delegate is authorized in DAO settings'));
  }
}

// Only run demonstration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  demonstrateBasicTrading().catch(console.error);
}