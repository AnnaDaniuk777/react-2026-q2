import { buildCsv } from '@/lib/csv';
import type { Pokemon } from '@/types';

export async function POST(request: Request) {
  const formData = await request.formData();
  const raw = formData.get('items');

  let items: Pokemon[] = [];
  try {
    items = raw ? (JSON.parse(String(raw)) as Pokemon[]) : [];
  } catch {
    return new Response('Invalid payload', { status: 400 });
  }

  const csv = buildCsv(items);

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv;charset=utf-8;',
      'Content-Disposition': `attachment; filename="${items.length}_items.csv"`,
    },
  });
}
