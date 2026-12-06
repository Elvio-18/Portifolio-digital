import { profile, links } from '@/data/content';

// GET /api/profile — perfil e links (mesmo JSON da API Express).
export async function GET() {
  return Response.json({ profile, links });
}
