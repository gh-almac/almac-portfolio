export interface ProjectMeta {
  slug: string;
  title: string;
  date: string;
  year: string;
  category: string;
  client: string;
  image: string;
  excerpt: string;
  tags: string[];
  gradient: string;
  span: string;
}

export interface Project extends ProjectMeta {
  content: string;
}

const modules = import.meta.glob("../content/projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, "");
    data[key] = val;
  }

  return { data, content: match[2].trim() };
}

function pathToSlug(path: string): string {
  return path.replace(/^.*\//, "").replace(/\.md$/, "");
}

export function getAllProjects(): ProjectMeta[] {
  return Object.entries(modules)
    .map(([path, raw]) => {
      const slug = pathToSlug(path);
      const { data } = parseFrontmatter(raw);
      const tags = data.tags ? data.tags.split(",").map((t) => t.trim()) : [];
      return { slug, ...data, tags } as ProjectMeta;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getProject(slug: string): Project | null {
  const entry = Object.entries(modules).find(([path]) => pathToSlug(path) === slug);
  if (!entry) return null;
  const [path, raw] = entry;
  const { data, content } = parseFrontmatter(raw);
  const tags = data.tags ? data.tags.split(",").map((t) => t.trim()) : [];
  return { slug: pathToSlug(path), ...data, tags, content } as Project;
}
