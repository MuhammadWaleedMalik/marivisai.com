import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Validate inputs
    if (!name || !email || !password || !fullName || !description || !experience || age === undefined) {
      return NextResponse.json(
        { error: 'All fields are required: name, email, password, fullName, description, experience, age' },
        { status: 400 }
      );
    }

    const parsedAge = Number(age);
    if (isNaN(parsedAge) || parsedAge <= 0) {
      return NextResponse.json(
        { error: 'Please enter a valid age' },
        { status: 400 }
      );
    }

    // Check if registering as admin email
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@gmail.com';
    if (email.toLowerCase() === adminEmail.toLowerCase()) {
      return NextResponse.json(
        { error: 'Email address is reserved for admin' },
        { status: 400 }
      );
    }

    // Check duplicate email
    const existingUserByEmail = (await db.getUserByEmail(email));
    if (existingUserByEmail) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Check duplicate username
    const existingUserByName = (await db.getUserByName(name));
    if (existingUserByName) {
      return NextResponse.json(
        { error: 'Username is already taken' },
        { status: 400 }
      );
    }

    // Create user
    const newUser = {
      id: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      name,
      email,
      passwordHash: hashPassword(password),
      fullName,
      description,
      experience,
      age: parsedAge,
      package: null,
      packageStatus: null,
      createdAt: new Date().toISOString()
    };

    (await db.addUser(newUser));

    return NextResponse.json(
      { message: 'User registered successfully', userId: newUser.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
