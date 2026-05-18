import { NextResponse } from 'next/server';
import { ensureDb } from '../../../src/db/init';
import { DatabaseStorageAdapter } from '../../../src/repositories/adapters/database.adapter';

ensureDb();
const adapter = new DatabaseStorageAdapter();

export async function GET() {
  const projects = await adapter.listProjects();
  return NextResponse.json(projects);
}
