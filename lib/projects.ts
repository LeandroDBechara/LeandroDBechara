import dgtWeb from "@/content/projects/dgt-web.json";
import metalcNet from "@/content/projects/metalc-net.json";
import monitorBcra from "@/content/projects/monitor-bcra.json";
import verdeando from "@/content/projects/verdeando.json";
import verdeandoApp from "@/content/projects/verdeando-app.json";
import verdeandoBack from "@/content/projects/verdeando-back.json";
import verdeandoTheGame from "@/content/projects/verdeando-the-game.json";
import type { Project } from "./types";

// Display order. Parts of an ecosystem (projects with `parent`) go last:
// they are listed inside their parent's page, not on their own.
const projects = [
  monitorBcra,
  verdeando,
  dgtWeb,
  metalcNet,
  verdeandoApp,
  verdeandoBack,
  verdeandoTheGame,
] as Project[];

const topLevelProjects = projects.filter((project) => !project.parent);

/** Top-level projects only (no ecosystem parts). */
export function getProjects() {
  return topLevelProjects;
}

export function getFeaturedProjects() {
  return topLevelProjects.slice(0, 3);
}

/** Every project, including ecosystem parts, so their URLs keep working. */
export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
