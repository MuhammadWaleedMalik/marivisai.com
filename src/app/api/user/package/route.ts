import { NextResponse } from 'next/server';
import { checkoutError, demoPlan, invalidPlan, plans, signIn } from '@/lib/demo-checkout';
import { cookies } from 'next/headers';
import { verifySession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const plan = await demoPlan(request);
    if (!plan) return invalidPlan();
    const token = (await cookies()).get('session')?.value;
    const claims = token && verifySession(token);
    if (!claims || claims.role === 'admin') return signIn();
    const user = await db.getUserById(claims.userId);
    if (!user || user.packageStatus === 'seized') return signIn();
    const updated = await db.updateUser(user.id, { package: plan, packageStatus: 'active', demoCheckout: true });
    if (!updated) return signIn();
    return NextResponse.json({ demo: true, plan: plans[plan], user: { id: updated.id, name: updated.name, package: updated.package } });
  } catch {
    return checkoutError();
  }
}
