import { projects } from '@/data/content';

// GET /api/projects — lista de projetos (mesmo JSON da API Express).
export async function GET() {
  return Response.json(projects);
}
