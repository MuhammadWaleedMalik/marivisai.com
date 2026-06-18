import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('session')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const payload = verifySession(token);
    if (!payload || payload.role === 'admin') {
      return NextResponse.json({ error: 'Only regular users can purchase packages' }, { status: 403 });
    }

    const body = await request.json();
    const { packageName, cardCredentials } = body;

    if (!packageName || !['basic', 'standard', 'premium'].includes(packageName)) {
      return NextResponse.json({ error: 'Invalid package selected' }, { status: 400 });
    }

    if (!cardCredentials || !cardCredentials.cardNumber || !cardCredentials.expiry || !cardCredentials.cvv || !cardCredentials.cardholderName) {
      return NextResponse.json({ error: 'Card credentials are required' }, { status: 400 });
    }

    // Card format basic checks (mock validation)
    const { cardNumber, expiry, cvv, cardholderName } = cardCredentials;
    if (cardNumber.replace(/\s/g, '').length < 13 || cvv.length < 3) {
      return NextResponse.json({ error: 'Invalid card details format' }, { status: 400 });
    }

    // Update user subscription in database
    const updatedUser = db.updateUser(payload.userId, {
      package: packageName,
      packageStatus: 'active',
      cardCredentials: {
        cardNumber: cardNumber.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim(), // Format with spaces
        expiry,
        cvv: '***', // Mask CVV for testing privacy
        cardholderName
      }
    });

    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: `Successfully subscribed to the ${packageName} plan!`,
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        package: updatedUser.package,
        packageStatus: updatedUser.packageStatus
      }
    });

  } catch (error) {
    console.error('Package subscription API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
