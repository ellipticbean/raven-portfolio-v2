"use client";

import Link from "next/link";
import type { Project, ProjectCategory } from "@/data/projects";

type Folder = { name: ProjectCategory; marker: string; description: string };

const folders: Folder[] = [
  { name: "Bots", marker: "01", description: "Bots, automation, and community tools." },
  { name: "Websites", marker: "02", description: "Interactive websites and browser-based experiments." },
  { name: "Desktop Apps", marker: "03", description: "Programs you download and run on your own computer." },
  { name: "Other Projects", marker: "04", description: "A home for experiments that don’t fit the folders above." },
];

function category(project: Project): ProjectCategory {
  return project.category ?? "Other Projects";
}

export default function ProjectFolders({ projects }: { projects: Project[] }) {
  const populated = folders.map((folder) => ({
    ...folder,
    items: projects.filter((project) => category(project) === folder.name),
  })).filter((folder) => folder.items.length > 0);

  return (
    <div className="space-y-4">
      {populated.map((folder, folderIndex) => (
        <details
          key={folder.name}
          className="retro-project-folder"
          open={folderIndex === 0 || folder.items.some((project) => project.isNew)}
          data-reveal
        >
          <summary className="retro-folder-summary">
            <span className="retro-folder-icon" aria-hidden="true">▰</span>
            <span className="retro-folder-copy">
              <span className="retro-folder-title mono">{folder.name}</span>
              <span className="retro-folder-description">{folder.description}</span>
            </span>
            {folder.items.some((project) => project.isNew) && <span className="retro-new-badge mono">NEW</span>}
            <span className="retro-folder-count mono">{String(folder.items.length).padStart(2, "0")} ITEMS</span>
            <span className="retro-folder-chevron" aria-hidden="true">＋</span>
          </summary>
          <div className="retro-file-list" role="list">
            <div className="retro-file-head mono" aria-hidden="true">
              <span>#</span><span>Name</span><span>Description</span><span>Built with</span><span />
            </div>
            {folder.items.map((project, index) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                role="listitem"
                className={`retro-file-row ${project.isNew ? "is-new" : ""}`}
              >
                <span className="retro-file-id mono">{folder.marker}-{String(index + 1).padStart(2, "0")}</span>
                <span className="retro-file-main">
                  <span className="retro-file-name">
                    {project.name}
                    {project.isNew && <b className="retro-new-badge mono">NEW</b>}
                  </span>
                  <span className="retro-file-type mono">{project.type}</span>
                </span>
                <span className="retro-file-desc">{project.description}</span>
                <span className="retro-file-tags">
                  {project.tech.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}
                </span>
                <span className="retro-file-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
