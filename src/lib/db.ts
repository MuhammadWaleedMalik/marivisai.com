import { MongoClient } from 'mongodb';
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
  demoCheckout?: boolean;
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

type StoredDatabase = {_id: string; version: number; data: DatabaseSchema};
const revisions = new WeakMap<DatabaseSchema, number>();
let mongo: Promise<MongoClient> | undefined;

async function records() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required.');
  mongo ??= new MongoClient(uri).connect().catch(error => { mongo = undefined; throw error; });
  return (await mongo).db().collection<StoredDatabase>('application_state');
}

function cleanData(data: DatabaseSchema): DatabaseSchema {
  const cleaned = JSON.parse(JSON.stringify(data, (key, value) =>
    /^(cardDetails|cardInfo|cardCredentials|cardNumber|cardholder|cardholderName|nameOnCard|cardExpiry|cardCvc|cvv|cvc)$/i.test(key) ? undefined : value,
  )) as DatabaseSchema;
  const fields = cleaned.contactInfo as unknown as Record<string, unknown>;
  if (fields) {
    for (const key of Object.keys(fields)) {
      if (key.toLowerCase().endsWith('email')) fields[key] = "contact@marivisai.invalid";
      if (key.toLowerCase().includes('phone')) fields[key] = '12345678';
      if (key === 'companyName') fields[key] = "marivisai.com";
    }
  }
  return cleaned;
}

async function firstState(): Promise<DatabaseSchema> {
  const defaults: DatabaseSchema = {users: [], contactInfo: DEFAULT_CONTACT_INFO};
  try {
    const source = await fs.promises.readFile(DB_FILE, 'utf8');
    const restored = JSON.parse(source) as Partial<DatabaseSchema>;
    return cleanData({...defaults, ...restored});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return cleanData(defaults);
  }
}

export async function readDb(): Promise<DatabaseSchema> {
  const collection = await records();
  let current = await collection.findOne({_id: 'site'});
  if (!current) {
    const data = await firstState();
    await collection.updateOne({_id: 'site'}, {$setOnInsert: {version: 0, data}}, {upsert: true});
    current = await collection.findOne({_id: 'site'});
  }
  if (!current) throw new Error('Database initialization failed.');
  const data = cleanData(current.data);
  revisions.set(data, current.version);
  return data;
}

export async function writeDb(data: DatabaseSchema): Promise<void> {
  const version = revisions.get(data);
  if (version === undefined) throw new Error('A fresh database snapshot is required.');
  const saved = await (await records()).updateOne({_id: 'site', version}, {$set: {data: cleanData(data)}, $inc: {version: 1}});
  if (!saved.matchedCount) throw new Error('The account data changed. Retry the request.');
  revisions.set(data, version + 1);
}
// User-specific database helper functions
export const db = {
  async getUsers(): Promise<User[]> {
    return (await readDb()).users;
  },

  async getUserById(id: string): Promise<User | undefined> {
    return (await this.getUsers()).find(u => u.id === id);
  },

  async getUserByEmail(email: string): Promise<User | undefined> {
    return (await this.getUsers()).find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  async getUserByName(name: string): Promise<User | undefined> {
    return (await this.getUsers()).find(u => u.name.toLowerCase() === name.toLowerCase());
  },

  async addUser(user: User): Promise<void> {
    const data = (await readDb());
    if (data.users.some(existing => existing.email.toLowerCase() === user.email.toLowerCase() || existing.name.toLowerCase() === user.name.toLowerCase())) {
      throw new Error("This account already exists.");
    }
    data.users.push(user);
    (await writeDb(data));
  },

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const data = (await readDb());
    const index = data.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    
    data.users[index] = { ...data.users[index], ...updates };
    (await writeDb(data));
    return data.users[index];
  },

  async deleteUser(id: string): Promise<boolean> {
    const data = (await readDb());
    const initialLength = data.users.length;
    data.users = data.users.filter(u => u.id !== id);
    (await writeDb(data));
    return data.users.length < initialLength;
  },

  async getContactInfo(): Promise<ContactInfo> {
    return (await readDb()).contactInfo;
  },

  async updateContactInfo(updates: Partial<ContactInfo>): Promise<ContactInfo> {
    const data = (await readDb());
    data.contactInfo = { ...data.contactInfo, ...updates };
    (await writeDb(data));
    return data.contactInfo;
  }
};
