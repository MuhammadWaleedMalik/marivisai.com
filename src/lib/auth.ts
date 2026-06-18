import crypto from 'crypto';

// Hash password using crypto PBKDF2
export function hashPassword(password: string): string {
  const salt = 'marivisai_salt_secure_2026';
  const iterations = 1000;
  const keylen = 64;
  const digest = 'sha512';
  return crypto.pbkdf2Sync(password, salt, iterations, keylen, digest).toString('hex');
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  exp: number;
}

// Custom simple JWT-like token signature using HMAC-SHA256
export function signSession(payload: Omit<SessionPayload, 'exp'>): string {
  const secret = process.env.SESSION_SECRET || 'fallback_secret_marivisai_key';
  
  // Set expiration to 7 days
  const exp = Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60);
  const fullPayload: SessionPayload = { ...payload, exp };

  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  
  const signature = crypto
    .createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64url');

  return `${header}.${body}.${signature}`;
}

export function verifySession(token: string): SessionPayload | null {
  if (!token) return null;
  
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [header, body, signature] = parts;
  const secret = process.env.SESSION_SECRET || 'fallback_secret_marivisai_key';

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${header}.${body}`)
    .digest('base64url');

  if (signature !== expectedSignature) {
    return null;
  }

  try {
    const payload: SessionPayload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    
    // Check if token has expired
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    
    return payload;
  } catch (e) {
    return null;
  }
}
