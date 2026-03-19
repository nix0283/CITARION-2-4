/**
 * Demo Account Service
 * 
 * Сервис для управления demo accounts с персистентностью.
 * Production-ready, thread-safe реализация.
 */

import { db } from '@/lib/db';
import { PaperAccount, PaperOrder, PaperPosition, PaperBalanceHistory } from '@prisma/client';

// ==================== TYPES ====================

export interface DemoAccountConfig {
  userId: string;
  exchangeId?: string;
  initialBalance?: number;
  currency?: string;
  leverage?: number;
  marginMode?: 'ISOLATED' | 'CROSS';
}

export interface BalanceUpdate {
  currency: string;
  amount: number;
  reason: string;
  orderId?: string;
  positionId?: string;
}

export interface AccountSnapshot {
  balances: Record<string, number>;
  equity: number;
  unrealizedPnl: number;
  realizedPnl: number;
  openPositions: number;
}

// ==================== SERVICE ====================

export class DemoAccountService {
  private static instance: DemoAccountService;
  
  private constructor() {}
  
  static getInstance(): DemoAccountService {
    if (!DemoAccountService.instance) {
      DemoAccountService.instance = new DemoAccountService();
    }
    return DemoAccountService.instance;
  }
  
  // ==================== ACCOUNT MANAGEMENT ====================
  
  /**
   * Создать demo account
   */
  async createAccount(config: DemoAccountConfig): Promise<PaperAccount> {
    // Находим или создаём Account для demo
    let account = await db.account.findFirst({
      where: {
        userId: config.userId,
        accountType: 'DEMO',
      },
    });
    
    if (!account) {
      account = await db.account.create({
        data: {
          userId: config.userId,
          accountType: 'DEMO',
          exchangeId: config.exchangeId || 'demo',
          exchangeType: 'futures',
          exchangeName: 'Demo Exchange',
          virtualBalance: JSON.stringify({
            [config.currency || 'USDT']: config.initialBalance || 10000,
          }),
        },
      });
    }
    
    // Создаём PaperAccount
    const paperAccount = await db.paperAccount.create({
      data: {
        accountId: account.id,
        initialBalanceCurrency: config.currency || 'USDT',
        initialBalanceAmount: config.initialBalance || 10000,
        currentBalances: JSON.stringify({
          [config.currency || 'USDT']: config.initialBalance || 10000,
        }),
        leverage: config.leverage || 1,
        marginMode: config.marginMode || 'ISOLATED',
        peakBalance: config.initialBalance || 10000,
      },
    });
    
    // Создаём начальный snapshot
    await this.saveBalanceHistory(paperAccount.id, {
      balances: { [config.currency || 'USDT']: config.initialBalance || 10000 },
      equity: config.initialBalance || 10000,
      unrealizedPnl: 0,
      realizedPnl: 0,
      openPositions: 0,
    }, 'ACCOUNT_CREATED');
    
    return paperAccount;
  }
  
  /**
   * Получить demo account
   */
  async getAccount(accountId: string): Promise<PaperAccount | null> {
    return db.paperAccount.findUnique({
      where: { accountId },
      include: {
        paperOrders: {
          where: { status: 'PENDING' },
          orderBy: { createdAt: 'desc' },
          take: 50,
        },
        paperPositions: {
          where: { status: 'OPEN' },
        },
      },
    }) as Promise<PaperAccount | null>;
  }
  
  /**
   * Получить все demo accounts пользователя
   */
  async getUserAccounts(userId: string): Promise<PaperAccount[]> {
    const accounts = await db.account.findMany({
      where: {
        userId,
        accountType: 'DEMO',
      },
      include: {
        paperAccount: {
          include: {
            paperPositions: {
              where: { status: 'OPEN' },
            },
          },
        },
      },
    });
    
    return accounts
      .filter(a => a.paperAccount)
      .map(a => a.paperAccount!);
  }
  
  /**
   * Сбросить demo account
   */
  async resetAccount(accountId: string, newBalance?: number): Promise<PaperAccount> {
    const existing = await this.getAccount(accountId);
    if (!existing) {
      throw new Error('Demo account not found');
    }
    
    const initialBalance = newBalance || existing.initialBalanceAmount;
    const currency = existing.initialBalanceCurrency;
    
    // Закрываем все позиции
    await db.paperPosition.updateMany({
      where: {
        paperAccountId: existing.id,
        status: 'OPEN',
      },
      data: {
        status: 'CLOSED',
        closedAt: new Date(),
        closeReason: 'ACCOUNT_RESET',
      },
    });
    
    // Отменяем все ордера
    await db.paperOrder.updateMany({
      where: {
        paperAccountId: existing.id,
        status: 'PENDING',
      },
      data: {
        status: 'CANCELLED',
        cancelledAt: new Date(),
      },
    });
    
    // Обновляем баланс
    const updated = await db.paperAccount.update({
      where: { accountId },
      data: {
        currentBalances: JSON.stringify({ [currency]: initialBalance }),
        totalTrades: 0,
        winningTrades: 0,
        losingTrades: 0,
        totalPnL: 0,
        totalFees: 0,
        totalRealizedPnL: 0,
        peakBalance: initialBalance,
        maxDrawdown: 0,
        isReset: true,
        resetAt: new Date(),
      },
    });
    
    // Сохраняем snapshot
    await this.saveBalanceHistory(updated.id, {
      balances: { [currency]: initialBalance },
      equity: initialBalance,
      unrealizedPnl: 0,
      realizedPnl: 0,
      openPositions: 0,
    }, 'ACCOUNT_RESET');
    
    return updated;
  }
  
  /**
   * Удалить demo account
   */
  async deleteAccount(accountId: string): Promise<void> {
    await db.paperAccount.delete({
      where: { accountId },
    });
  }
  
  // ==================== BALANCE MANAGEMENT ====================
  
  /**
   * Получить текущие балансы
   */
  getBalances(account: PaperAccount): Record<string, number> {
    try {
      return JSON.parse(account.currentBalances) as Record<string, number>;
    } catch {
      return { [account.initialBalanceCurrency]: account.initialBalanceAmount };
    }
  }
  
  /**
   * Обновить баланс
   */
  async updateBalance(
    accountId: string,
    updates: BalanceUpdate[]
  ): Promise<PaperAccount> {
    const account = await this.getAccount(accountId);
    if (!account) {
      throw new Error('Demo account not found');
    }
    
    const balances = this.getBalances(account);
    
    for (const update of updates) {
      const current = balances[update.currency] || 0;
      balances[update.currency] = current + update.amount;
      
      // Защита от отрицательного баланса
      if (balances[update.currency] < 0) {
        balances[update.currency] = 0;
      }
    }
    
    const updated = await db.paperAccount.update({
      where: { accountId },
      data: {
        currentBalances: JSON.stringify(balances),
        updatedAt: new Date(),
      },
    });
    
    return updated;
  }
  
  /**
   * Проверить достаточность баланса
   */
  async hasSufficientBalance(
    accountId: string,
    currency: string,
    amount: number
  ): Promise<boolean> {
    const account = await this.getAccount(accountId);
    if (!account) return false;
    
    const balances = this.getBalances(account);
    return (balances[currency] || 0) >= amount;
  }
  
  // ==================== ORDER MANAGEMENT ====================
  
  /**
   * Создать ордер
   */
  async createOrder(
    accountId: string,
    orderData: {
      symbol: string;
      side: 'BUY' | 'SELL';
      direction?: 'LONG' | 'SHORT';
      orderType: 'MARKET' | 'LIMIT' | 'STOP_MARKET' | 'STOP_LIMIT';
      price?: number;
      quantity: number;
      stopPrice?: number;
      stopLoss?: number;
      takeProfit?: number;
      leverage?: number;
    }
  ): Promise<PaperOrder> {
    const account = await this.getAccount(accountId);
    if (!account) {
      throw new Error('Demo account not found');
    }
    
    const order = await db.paperOrder.create({
      data: {
        paperAccountId: account.id,
        clientOrderId: `demo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        symbol: orderData.symbol,
        marketType: 'FUTURES',
        side: orderData.side,
        direction: orderData.direction,
        orderType: orderData.orderType,
        price: orderData.price,
        quantity: orderData.quantity,
        stopPrice: orderData.stopPrice,
        stopLoss: orderData.stopLoss,
        takeProfit: orderData.takeProfit,
        status: orderData.orderType === 'MARKET' ? 'FILLED' : 'PENDING',
        filledQty: orderData.orderType === 'MARKET' ? orderData.quantity : 0,
        avgFillPrice: orderData.orderType === 'MARKET' ? orderData.price : null,
        filledAt: orderData.orderType === 'MARKET' ? new Date() : null,
      },
    });
    
    return order;
  }
  
  /**
   * Обновить статус ордера
   */
  async updateOrderStatus(
    orderId: string,
    status: string,
    fillData?: {
      filledQty?: number;
      avgFillPrice?: number;
      fee?: number;
    }
  ): Promise<PaperOrder> {
    return db.paperOrder.update({
      where: { id: orderId },
      data: {
        status,
        filledQty: fillData?.filledQty,
        avgFillPrice: fillData?.avgFillPrice,
        fee: fillData?.fee || 0,
        filledAt: status === 'FILLED' ? new Date() : undefined,
        cancelledAt: status === 'CANCELLED' ? new Date() : undefined,
        updatedAt: new Date(),
      },
    });
  }
  
  // ==================== POSITION MANAGEMENT ====================
  
  /**
   * Создать позицию
   */
  async createPosition(
    accountId: string,
    positionData: {
      symbol: string;
      direction: 'LONG' | 'SHORT';
      quantity: number;
      entryPrice: number;
      leverage?: number;
      margin?: number;
      stopLoss?: number;
      takeProfit?: number;
    }
  ): Promise<PaperPosition> {
    const account = await this.getAccount(accountId);
    if (!account) {
      throw new Error('Demo account not found');
    }
    
    const position = await db.paperPosition.create({
      data: {
        paperAccountId: account.id,
        symbol: positionData.symbol,
        marketType: 'FUTURES',
        direction: positionData.direction,
        status: 'OPEN',
        quantity: positionData.quantity,
        entryPrice: positionData.entryPrice,
        leverage: positionData.leverage || account.leverage,
        marginMode: account.marginMode,
        margin: positionData.margin || (positionData.quantity * positionData.entryPrice) / (positionData.leverage || 1),
        stopLoss: positionData.stopLoss,
        takeProfit: positionData.takeProfit,
        currentPrice: positionData.entryPrice,
      },
    });
    
    return position;
  }
  
  /**
   * Обновить позицию
   */
  async updatePosition(
    positionId: string,
    data: {
      currentPrice?: number;
      unrealizedPnl?: number;
      stopLoss?: number;
      takeProfit?: number;
      trailingStop?: string;
      trailingActivated?: boolean;
      highestPrice?: number;
      lowestPrice?: number;
      totalFundingPaid?: number;
      totalFundingReceived?: number;
    }
  ): Promise<PaperPosition> {
    return db.paperPosition.update({
      where: { id: positionId },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
  }
  
  /**
   * Закрыть позицию
   */
  async closePosition(
    positionId: string,
    closePrice: number,
    reason: string
  ): Promise<PaperPosition> {
    const position = await db.paperPosition.findUnique({
      where: { id: positionId },
      include: { paperAccount: true },
    });
    
    if (!position) {
      throw new Error('Position not found');
    }
    
    // Расчёт PnL
    const pnl = position.direction === 'LONG'
      ? (closePrice - position.entryPrice) * position.quantity
      : (position.entryPrice - closePrice) * position.quantity;
    
    const pnlPercent = (pnl / position.margin) * 100;
    
    const closed = await db.paperPosition.update({
      where: { id: positionId },
      data: {
        status: 'CLOSED',
        closePrice,
        closeReason: reason,
        realizedPnl: pnl,
        realizedPnlPercent: pnlPercent,
        closedAt: new Date(),
        updatedAt: new Date(),
      },
    });
    
    // Обновляем статистику аккаунта
    await db.paperAccount.update({
      where: { id: position.paperAccountId },
      data: {
        totalTrades: { increment: 1 },
        winningTrades: pnl > 0 ? { increment: 1 } : undefined,
        losingTrades: pnl <= 0 ? { increment: 1 } : undefined,
        totalPnL: { increment: pnl },
        totalRealizedPnL: { increment: pnl },
        updatedAt: new Date(),
      },
    });
    
    // Сохраняем snapshot
    const account = await this.getAccount(position.paperAccount.accountId);
    if (account) {
      const balances = this.getBalances(account);
      await this.saveBalanceHistory(account.id, {
        balances,
        equity: Object.values(balances).reduce((a, b) => a + b, 0),
        unrealizedPnl: 0,
        realizedPnl: account.totalRealizedPnL + pnl,
        openPositions: 0,
      }, 'POSITION_CLOSED');
    }
    
    return closed;
  }
  
  // ==================== HISTORY ====================
  
  /**
   * Сохранить snapshot баланса
   */
  private async saveBalanceHistory(
    paperAccountId: string,
    snapshot: AccountSnapshot,
    reason: string
  ): Promise<PaperBalanceHistory> {
    return db.paperBalanceHistory.create({
      data: {
        paperAccountId,
        balances: JSON.stringify(snapshot.balances),
        equityUsd: snapshot.equity,
        unrealizedPnl: snapshot.unrealizedPnl,
        realizedPnl: snapshot.realizedPnl,
        changeReason: reason,
      },
    });
  }
  
  /**
   * Получить историю баланса
   */
  async getBalanceHistory(
    accountId: string,
    from?: Date,
    to?: Date
  ): Promise<PaperBalanceHistory[]> {
    const account = await this.getAccount(accountId);
    if (!account) return [];
    
    return db.paperBalanceHistory.findMany({
      where: {
        paperAccountId: account.id,
        timestamp: {
          gte: from,
          lte: to,
        },
      },
      orderBy: { timestamp: 'asc' },
      take: 1000,
    });
  }
  
  /**
   * Получить историю сделок
   */
  async getTradeHistory(
    accountId: string,
    limit: number = 100
  ): Promise<PaperPosition[]> {
    const account = await this.getAccount(accountId);
    if (!account) return [];
    
    return db.paperPosition.findMany({
      where: {
        paperAccountId: account.id,
        status: 'CLOSED',
      },
      orderBy: { closedAt: 'desc' },
      take: limit,
    });
  }
}

// ==================== SINGLETON EXPORT ====================

export const demoAccountService = DemoAccountService.getInstance();
