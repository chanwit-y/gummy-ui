import { NextResponse } from 'next/server';
import { ensureDb } from '../../../../../../../src/db/init';
import { DatabaseStorageAdapter } from '../../../../../../../src/repositories/adapters/database.adapter';

ensureDb();
const adapter = new DatabaseStorageAdapter();

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; key: string }> },
) {
  const { id, key } = await params;
  const config = await adapter.getConfig(id, key);
  if (!config) return NextResponse.json(null, { status: 404 });
  return NextResponse.json(config);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string; key: string }> },
) {
  const { id, key } = await params;
  const config = await request.json();
  await adapter.saveConfig(id, key, config);
  return NextResponse.json({ ok: true });
}
