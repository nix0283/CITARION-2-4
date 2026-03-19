/**
 * Demo Account API Routes
 * 
 * REST API для управления demo accounts.
 */

import { NextRequest, NextResponse } from 'next/server';
import { demoAccountService } from '@/lib/demo-trading/demo-account-service';

// ==================== GET - List Accounts ====================

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const accountId = searchParams.get('accountId');
    
    if (accountId) {
      const account = await demoAccountService.getAccount(accountId);
      
      if (!account) {
        return NextResponse.json(
          { error: 'Account not found' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ account });
    }
    
    if (!userId) {
      return NextResponse.json(
        { error: 'userId required' },
        { status: 400 }
      );
    }
    
    const accounts = await demoAccountService.getUserAccounts(userId);
    
    return NextResponse.json({ accounts });
  } catch (error) {
    console.error('[Demo Account API] GET error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// ==================== POST - Create Account ====================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const { 
      userId,
      exchangeId,
      initialBalance,
      currency,
      leverage,
      marginMode,
    } = body;
    
    if (!userId) {
      return NextResponse.json(
        { error: 'userId required' },
        { status: 400 }
      );
    }
    
    const account = await demoAccountService.createAccount({
      userId,
      exchangeId,
      initialBalance: initialBalance ? parseFloat(initialBalance) : undefined,
      currency,
      leverage: leverage ? parseInt(leverage) : undefined,
      marginMode,
    });
    
    return NextResponse.json({ account }, { status: 201 });
  } catch (error) {
    console.error('[Demo Account API] POST error:', error);
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    );
  }
}

// ==================== PUT - Update/Reset Account ====================

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, accountId, newBalance } = body;
    
    if (!accountId) {
      return NextResponse.json(
        { error: 'accountId required' },
        { status: 400 }
      );
    }
    
    if (action === 'reset') {
      const account = await demoAccountService.resetAccount(
        accountId,
        newBalance ? parseFloat(newBalance) : undefined
      );
      
      return NextResponse.json({ account });
    }
    
    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('[Demo Account API] PUT error:', error);
    return NextResponse.json(
      { error: 'Failed to update account' },
      { status: 500 }
    );
  }
}

// ==================== DELETE - Delete Account ====================

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const accountId = searchParams.get('accountId');
    
    if (!accountId) {
      return NextResponse.json(
        { error: 'accountId required' },
        { status: 400 }
      );
    }
    
    await demoAccountService.deleteAccount(accountId);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Demo Account API] DELETE error:', error);
    return NextResponse.json(
      { error: 'Failed to delete account' },
      { status: 500 }
    );
  }
}
