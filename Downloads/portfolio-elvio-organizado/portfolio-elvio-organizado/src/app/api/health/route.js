// GET /api/health — status do servidor (mesmo JSON da API Express).
export async function GET() {
  return Response.json({ status: 'ok', app: 'portfolio-elvio' });
}
