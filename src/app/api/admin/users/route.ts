import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { db } from '@/lib/db';

// Verify requester is admin
async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('session')?.value;
  if (!token) return false;
  
  const payload = verifySession(token);
  return payload !== null && payload.role === 'admin';
}

// 1. Get list of all users
export async function GET() {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const users = (await db.getUsers()).map(user => {
      // Return details excluding password hash
      const { passwordHash, ...safeUser } = user;
      return safeUser;
    });

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Admin GET users error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// 2. Modify user subscription status (seize/activate)
export async function PUT(request: NextRequest) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const body = await request.json();
    const { userId, action } = body;

    if (!userId || !action || !['seize', 'activate'].includes(action)) {
      return NextResponse.json({ error: 'Missing or invalid parameters' }, { status: 400 });
    }

    const user = (await db.getUserById(userId));
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const newStatus = action === 'seize' ? 'seized' : 'active';
    const updatedUser = (await db.updateUser(userId, { packageStatus: newStatus }));

    return NextResponse.json({
      message: `User package successfully ${action === 'seize' ? 'suspended' : 're-activated'}.`,
      user: {
        id: updatedUser?.id,
        name: updatedUser?.name,
        package: updatedUser?.package,
        packageStatus: updatedUser?.packageStatus
      }
    });
  } catch (error) {
    console.error('Admin PUT user status error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// 3. Delete a user
export async function DELETE(request: NextRequest) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const deleted = (await db.deleteUser(userId));
    if (!deleted) {
      return NextResponse.json({ error: 'User not found or already deleted' }, { status: 404 });
    }

    return NextResponse.json({ message: 'User deleted successfully.' });
  } catch (error) {
    console.error('Admin DELETE user error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
