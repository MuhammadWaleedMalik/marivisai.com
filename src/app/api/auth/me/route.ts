import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('session')?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const payload = verifySession(token);
    if (!payload) {
      // Clear invalid session cookie
      cookieStore.delete('session');
      return NextResponse.json({ user: null });
    }

    // Check if admin session
    if (payload.role === 'admin') {
      return NextResponse.json({
        user: {
          id: 'admin',
          name: 'Admin',
          email: payload.email,
          role: 'admin'
        }
      });
    }

    // Regular user details
    const user = (await db.getUserById(payload.userId));
    if (!user) {
      cookieStore.delete('session');
      return NextResponse.json({ user: null });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        fullName: user.fullName,
        description: user.description,
        experience: user.experience,
        age: user.age,
        role: 'user',
        package: user.package,
        packageStatus: user.packageStatus
      }
    });

  } catch (error) {
    console.error('Session retrieval API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
