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

// 1. Get contact details (Public)
export async function GET() {
  try {
    const contactInfo = (await db.getContactInfo());
    return NextResponse.json({ contactInfo });
  } catch (error) {
    console.error('GET contact info error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// 2. Update contact details (Admin only)
export async function PUT(request: NextRequest) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json({ error: 'Unauthorized. Admin access required.' }, { status: 403 });
    }

    const body = await request.json();
    const { supportEmail, bostonAddress, singaporeAddress } = body;

    if (!supportEmail || !bostonAddress || !singaporeAddress) {
      return NextResponse.json({ error: 'All contact fields are required' }, { status: 400 });
    }

    const updatedContact = (await db.updateContactInfo({
      supportEmail,
      bostonAddress,
      singaporeAddress
    }));

    return NextResponse.json({
      message: 'Website contact details updated successfully.',
      contactInfo: updatedContact
    });
  } catch (error) {
    console.error('PUT contact info error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
