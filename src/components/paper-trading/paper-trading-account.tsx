'use client';

/**
 * Paper Trading Account Component
 * 
 * UI для управления Paper Trading аккаунтами.
 * Интеграция с Real Order Book.
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Wallet, 
  Plus, 
  RefreshCw, 
  TrendingUp, 
  TrendingDown,
  MoreVertical,
  Trash2,
  Settings,
  Activity,
  BarChart3,
  LineChart,
  Zap,
  AlertCircle,
} from 'lucide-react';

// ==================== TYPES ====================

interface PaperAccountData {
  id: string;
  accountId: string;
  initialBalanceCurrency: string;
  initialBalanceAmount: number;
  currentBalances: string;
  leverage: number;
  marginMode: string;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  totalPnL: number;
  totalRealizedPnL: number;
  peakBalance: number;
  maxDrawdown: number;
  createdAt: string;
  updatedAt: string;
}

interface Position {
  id: string;
  symbol: string;
  direction: 'LONG' | 'SHORT';
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  unrealizedPnl: number;
  leverage: number;
  margin: number;
  status: string;
}

interface Order {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: string;
  price: number | null;
  quantity: number;
  status: string;
  createdAt: string;
}

// ==================== COMPONENT ====================

export function PaperTradingAccount() {
  const [accounts, setAccounts] = useState<PaperAccountData[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<PaperAccountData | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  
  // Form state
  const [newAccountForm, setNewAccountForm] = useState({
    initialBalance: '10000',
    currency: 'USDT',
    leverage: '1',
    marginMode: 'ISOLATED',
  });

  useEffect(() => {
    loadAccounts();
  }, []);

  useEffect(() => {
    if (selectedAccount) {
      loadAccountData(selectedAccount.accountId);
    }
  }, [selectedAccount]);

  const loadAccounts = async () => {
    try {
      // TODO: Get userId from auth context
      const userId = 'demo-user';
      const response = await fetch(`/api/demo-account?userId=${userId}`);
      
      if (response.ok) {
        const data = await response.json();
        setAccounts(data.accounts || []);
        if (data.accounts?.length > 0 && !selectedAccount) {
          setSelectedAccount(data.accounts[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAccountData = async (accountId: string) => {
    try {
      // Load positions and orders
      // TODO: Implement actual API calls
      setPositions([]);
      setOrders([]);
    } catch (error) {
      console.error('Failed to load account data:', error);
    }
  };

  const createAccount = async () => {
    try {
      const userId = 'demo-user';
      const response = await fetch('/api/demo-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          initialBalance: parseFloat(newAccountForm.initialBalance),
          currency: newAccountForm.currency,
          leverage: parseInt(newAccountForm.leverage),
          marginMode: newAccountForm.marginMode,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAccounts([...accounts, data.account]);
        setSelectedAccount(data.account);
        setCreateDialogOpen(false);
        resetForm();
      }
    } catch (error) {
      console.error('Failed to create account:', error);
    }
  };

  const resetAccount = async () => {
    if (!selectedAccount) return;
    
    try {
      const response = await fetch('/api/demo-account', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reset',
          accountId: selectedAccount.accountId,
        }),
      });

      if (response.ok) {
        loadAccounts();
      }
    } catch (error) {
      console.error('Failed to reset account:', error);
    }
  };

  const deleteAccount = async (accountId: string) => {
    try {
      const response = await fetch(`/api/demo-account?accountId=${accountId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setAccounts(accounts.filter(a => a.accountId !== accountId));
        if (selectedAccount?.accountId === accountId) {
          setSelectedAccount(accounts[0] || null);
        }
      }
    } catch (error) {
      console.error('Failed to delete account:', error);
    }
  };

  const resetForm = () => {
    setNewAccountForm({
      initialBalance: '10000',
      currency: 'USDT',
      leverage: '1',
      marginMode: 'ISOLATED',
    });
  };

  const parseBalances = (balancesJson: string): Record<string, number> => {
    try {
      return JSON.parse(balancesJson);
    } catch {
      return {};
    }
  };

  const formatCurrency = (amount: number, currency: string = 'USDT') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const calculateWinRate = (wins: number, total: number) => {
    if (total === 0) return 0;
    return (wins / total) * 100;
  };

  const calculateEquity = (account: PaperAccountData): number => {
    const balances = parseBalances(account.currentBalances);
    return Object.values(balances).reduce((sum, val) => sum + val, 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Paper Trading</h2>
          <p className="text-muted-foreground">
            Practice trading with virtual funds using real market data
          </p>
        </div>
        
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              New Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Paper Trading Account</DialogTitle>
              <DialogDescription>
                Start with virtual funds to practice your trading strategies
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="initialBalance">Initial Balance</Label>
                <Input
                  id="initialBalance"
                  type="number"
                  value={newAccountForm.initialBalance}
                  onChange={(e) => setNewAccountForm({ ...newAccountForm, initialBalance: e.target.value })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select
                  value={newAccountForm.currency}
                  onValueChange={(v) => setNewAccountForm({ ...newAccountForm, currency: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USDT">USDT</SelectItem>
                    <SelectItem value="USDC">USDC</SelectItem>
                    <SelectItem value="BTC">BTC</SelectItem>
                    <SelectItem value="ETH">ETH</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="leverage">Default Leverage</Label>
                <Select
                  value={newAccountForm.leverage}
                  onValueChange={(v) => setNewAccountForm({ ...newAccountForm, leverage: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1x</SelectItem>
                    <SelectItem value="2">2x</SelectItem>
                    <SelectItem value="5">5x</SelectItem>
                    <SelectItem value="10">10x</SelectItem>
                    <SelectItem value="20">20x</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={createAccount}>
                Create Account
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Accounts Grid */}
      {accounts.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Wallet className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Paper Trading Accounts</h3>
            <p className="text-muted-foreground text-center mb-4">
              Create your first paper trading account to start practicing
            </p>
            <Button onClick={() => setCreateDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Account
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <Card
              key={account.id}
              className={`cursor-pointer transition-all ${
                selectedAccount?.id === account.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedAccount(account)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    {formatCurrency(calculateEquity(account), account.initialBalanceCurrency)}
                  </CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => { setSelectedAccount(account); resetAccount(); }}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Reset Account
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => deleteAccount(account.accountId)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription>
                  {account.initialBalanceCurrency} Account
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* PnL */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total PnL</span>
                  <span className={`font-medium ${account.totalPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {account.totalPnL >= 0 ? '+' : ''}{formatCurrency(account.totalPnL)}
                  </span>
                </div>
                
                {/* Win Rate */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Win Rate</span>
                    <span>{calculateWinRate(account.winningTrades, account.totalTrades).toFixed(1)}%</span>
                  </div>
                  <Progress 
                    value={calculateWinRate(account.winningTrades, account.totalTrades)} 
                    className="h-2"
                  />
                </div>
                
                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Trades</span>
                  <span>{account.totalTrades}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Max Drawdown</span>
                  <span className="text-red-500">-{account.maxDrawdown.toFixed(2)}%</span>
                </div>
                
                {/* Leverage Badge */}
                <div className="flex gap-2">
                  <Badge variant="secondary">{account.leverage}x</Badge>
                  <Badge variant="outline">{account.marginMode}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Account Details */}
      {selectedAccount && (
        <Tabs defaultValue="positions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="positions" className="gap-2">
              <Activity className="w-4 h-4" />
              Positions
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <LineChart className="w-4 h-4" />
              History
            </TabsTrigger>
            <TabsTrigger value="performance" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Performance
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="positions">
            <Card>
              <CardHeader>
                <CardTitle>Open Positions</CardTitle>
                <CardDescription>
                  Active positions with real market prices
                </CardDescription>
              </CardHeader>
              <CardContent>
                {positions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                    <p>No open positions</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {positions.map((pos) => (
                      <div
                        key={pos.id}
                        className="flex items-center justify-between p-3 rounded-lg border"
                      >
                        <div>
                          <div className="font-medium">{pos.symbol}</div>
                          <div className="text-sm text-muted-foreground">
                            {pos.direction} @ {pos.entryPrice.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`font-medium ${pos.unrealizedPnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {pos.unrealizedPnl >= 0 ? '+' : ''}{pos.unrealizedPnl.toFixed(2)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {pos.leverage}x
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Pending Orders</CardTitle>
                <CardDescription>
                  Open orders waiting to be filled
                </CardDescription>
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                    <p>No pending orders</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-3 rounded-lg border"
                      >
                        <div>
                          <div className="font-medium">{order.symbol}</div>
                          <div className="text-sm text-muted-foreground">
                            {order.side} {order.quantity} @ {order.price?.toFixed(2) || 'Market'}
                          </div>
                        </div>
                        <Badge variant={order.status === 'PENDING' ? 'secondary' : 'default'}>
                          {order.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Trade History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <LineChart className="w-8 h-8 mx-auto mb-2" />
                  <p>Trade history will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="performance">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Total Trades</div>
                    <div className="text-2xl font-bold">{selectedAccount.totalTrades}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Win Rate</div>
                    <div className="text-2xl font-bold">
                      {calculateWinRate(selectedAccount.winningTrades, selectedAccount.totalTrades).toFixed(1)}%
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Total PnL</div>
                    <div className={`text-2xl font-bold ${selectedAccount.totalPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatCurrency(selectedAccount.totalPnL)}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Max Drawdown</div>
                    <div className="text-2xl font-bold text-red-500">
                      -{selectedAccount.maxDrawdown.toFixed(2)}%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Real Order Book Status */}
      <Card className="border-green-500/50 bg-green-500/5">
        <CardContent className="flex items-center gap-4 py-4">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500/20">
            <Zap className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Real Order Book Connected</div>
            <div className="text-sm text-muted-foreground">
              Paper trading uses live market data for realistic execution
            </div>
          </div>
          <Badge variant="outline" className="bg-green-500/20 text-green-500 border-green-500/50">
            Live
          </Badge>
        </CardContent>
      </Card>
    </div>
  );
}
