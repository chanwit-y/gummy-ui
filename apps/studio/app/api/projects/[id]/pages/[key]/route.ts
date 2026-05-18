import { NextResponse } from 'next/server';
import { ensureDb } from '../../../../../../src/db/init';
import { DatabaseStorageAdapter } from '../../../../../../src/repositories/adapters/database.adapter';

ensureDb();
const adapter = new DatabaseStorageAdapter();

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; key: string }> },
) {
  const { id, key } = await params;
  const page = await adapter.getPage(id, key);
  if (!page) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(page);
}
