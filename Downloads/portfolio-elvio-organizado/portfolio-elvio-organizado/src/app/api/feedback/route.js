import { list, put } from '@vercel/blob';

// GET /api/feedback — média, total e as avaliações mais recentes.
// POST /api/feedback — salva uma avaliação { name?, rating 1-5, message }.
// Os dados ficam num arquivo JSON no Vercel Blob (store "portifolio-feedback",
// token em BLOB_READ_WRITE_TOKEN, configurado no projeto da Vercel).
export const dynamic = 'force-dynamic';

const PATHNAME = 'feedback/feedback.json';
const MAX_ITEMS = 200;
const MAX_MESSAGE = 500;
const MAX_NAME = 60;

function clean(text, max) {
  return String(text ?? '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, max);
}

async function readAll() {
  const { blobs } = await list({ prefix: 'feedback/' });
  const file = blobs.find((b) => b.pathname === PATHNAME);
  if (!file) return [];
  const res = await fetch(file.url, { cache: 'no-store' });
  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

function summary(items) {
  const count = items.length;
  const average = count
    ? Math.round((items.reduce((sum, item) => sum + item.rating, 0) / count) * 10) / 10
    : 0;
  return { average, count, items: [...items].reverse().slice(0, 10) };
}

export async function GET() {
  try {
    const items = await readAll();
    return Response.json(summary(items));
  } catch {
    return Response.json(
      { average: 0, count: 0, items: [], error: 'unavailable' },
      { status: 503 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const rating = Number(body?.rating);
    const message = clean(body?.message, MAX_MESSAGE);
    const name = clean(body?.name, MAX_NAME) || 'Anônimo';

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json(
        { error: 'Escolha uma nota de 1 a 5 estrelas.' },
        { status: 400 },
      );
    }
    if (message.length < 2) {
      return Response.json(
        { error: 'Escreva um feedback com pelo menos 2 caracteres.' },
        { status: 400 },
      );
    }

    const items = await readAll();
    items.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      rating,
      message,
      createdAt: new Date().toISOString(),
    });
    const kept = items.slice(-MAX_ITEMS);
    await put(PATHNAME, JSON.stringify(kept, null, 2), {
      access: 'public',
      addRandomSuffix: false,
      contentType: 'application/json',
    });
    return Response.json(summary(kept), { status: 201 });
  } catch {
    return Response.json(
      { error: 'Não foi possível salvar sua avaliação. Tente de novo.' },
      { status: 503 },
    );
  }
}
