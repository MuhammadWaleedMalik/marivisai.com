import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'database.json');

export interface CardCredentials {
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardholderName: string;
}

export interface User {
  id: string;
  name: string; // username
  email: string;
  passwordHash: string;
  fullName: string;
  description: string;
  experience: string;
  age: number;
  package: 'basic' | 'standard' | 'premium' | null;
  packageStatus: 'active' | 'seized' | null;
  cardCredentials?: CardCredentials | null;
  createdAt: string;
}

export interface ContactInfo {
  supportEmail: string;
  bostonAddress: string;
  singaporeAddress: string;
}

interface DatabaseSchema {
  users: User[];
  contactInfo: ContactInfo;
}

const DEFAULT_CONTACT_INFO: ContactInfo = {
  supportEmail: 'support@marivisai.com',
  bostonAddress: '1340 Centre St., Suite 212\nNewton, MA 02459',
  singaporeAddress: '160 Robinson Road, #14-04 SBF\nCentre, Singapore 068914',
};

// Helper to ensure database file exists
function initializeDb(): DatabaseSchema {
  if (!fs.existsSync(DB_FILE)) {
    const defaultData: DatabaseSchema = {
      users: [],
      contactInfo: DEFAULT_CONTACT_INFO,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    return defaultData;
  }
  
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file, recreating:', err);
    const defaultData: DatabaseSchema = {
      users: [],
      contactInfo: DEFAULT_CONTACT_INFO,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    return defaultData;
  }
}

export function readDb(): DatabaseSchema {
  return initializeDb();
}

export function writeDb(data: DatabaseSchema): void {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// User-specific database helper functions
export const db = {
  getUsers(): User[] {
    return readDb().users;
  },

  getUserById(id: string): User | undefined {
    return this.getUsers().find(u => u.id === id);
  },

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  getUserByName(name: string): User | undefined {
    return this.getUsers().find(u => u.name.toLowerCase() === name.toLowerCase());
  },

  addUser(user: User): void {
    const data = readDb();
    data.users.push(user);
    writeDb(data);
  },

  updateUser(id: string, updates: Partial<User>): User | null {
    const data = readDb();
    const index = data.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    
    data.users[index] = { ...data.users[index], ...updates };
    writeDb(data);
    return data.users[index];
  },

  deleteUser(id: string): boolean {
    const data = readDb();
    const initialLength = data.users.length;
    data.users = data.users.filter(u => u.id !== id);
    writeDb(data);
    return data.users.length < initialLength;
  },

  getContactInfo(): ContactInfo {
    return readDb().contactInfo;
  },

  updateContactInfo(updates: Partial<ContactInfo>): ContactInfo {
    const data = readDb();
    data.contactInfo = { ...data.contactInfo, ...updates };
    writeDb(data);
    return data.contactInfo;
  }
};
