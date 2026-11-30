import { NextResponse } from 'next/server';
import { getProjects, Project } from '@/models/Project';
import fs from 'fs';
import path from 'path';

// `?archived=true` returns only archived projects (for the Recycle Bin).
// Otherwise returns live, non-archived projects (the main showcase).
export async function GET(req: Request) {
  const archivedOnly = new URL(req.url).searchParams.get('archived') === 'true';

  const filterProjects = (list: Project[]) =>
    list.filter((project: Project) => {
      const isArchived = !!(project as Project & { archived?: boolean }).archived;
      if (archivedOnly) return isArchived;
      return project.status === 'live' && !isArchived;
    });

  try {
    const projects: Project[] = await getProjects();
    const filtered = filterProjects(projects);
    if (filtered.length > 0) {
      return NextResponse.json(filtered);
    }
  } catch (error) {
    console.error('Error fetching portfolio projects from DB, falling back to local JSON:', error);
  }

  // Fallback to local JSON file
  try {
    const filePath = path.join(process.cwd(), 'projects-data.json');
    const fileData = fs.readFileSync(filePath, 'utf8');
    const localProjects: Project[] = JSON.parse(fileData);
    const filtered = filterProjects(localProjects);
    return NextResponse.json(filtered);
  } catch (jsonError) {
    console.error('Failed to load projects from JSON fallback:', jsonError);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
