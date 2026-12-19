import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectGallery from "@/components/ProjectGallery";
import TF2BotPlayground from "@/components/TF2BotPlayground";
import ThemeToggle from "@/components/ThemeToggle";
import Fireflies from "@/components/Fireflies";

type ProjectPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export async function generateMetadata({
    params,
}: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;

    const project = projects.find(
        (project) => project.slug === slug
    );

    if (!project) {
        return {
            title: "Project Not Found",
        };
    }

    return {
        title: project.name,
        description: project.description,
    };
}

function StatusDot() {
    return (
        <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-success"
        />
    );
}

export default async function ProjectPage({
    params,
}: ProjectPageProps) {
    const { slug } = await params;

    const project = projects.find(
        (project) => project.slug === slug
    );

    if (!project) {
        notFound();
    }

    const index = projects.findIndex((item) => item.slug === project.slug);
    const nextProject = projects[(index + 1) % projects.length];

    return (
        <main className="min-h-screen">
            <Fireflies />
            <header className="page-container retro-site-header flex items-center justify-between">
                <Link href="/" className="mono retro-brand text-sm font-semibold text-white">
                    RAVEN<span className="text-accent">.</span>
                </Link>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Link href="/#projects" className="menu-button">
                        ← all projects
                    </Link>
                </div>
            </header>

            <section className="page-container section-block">
                <div className="win">
                    <div className="win-titlebar mono">
                        <span>C:\Users\Raven\Projects\{project.name}</span>
                        <span className="win-controls" aria-hidden="true">_□×</span>
                    </div>

                    <div className="project-hero">
                        <div>
                            <p className="project-kicker mono">
                                <span>{project.type}</span>
                                <span className="project-status">
                                    <StatusDot />
                                    {project.status}
                                </span>
                            </p>

                            <h1>{project.name}</h1>

                            <p className="project-summary">{project.summary}</p>
                            <p className="project-description">{project.description}</p>

                            {project.links && project.links.length > 0 && (
                                <div className="project-links">
                                    {project.links.map((link, linkIndex) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className={`retro-profile-button${linkIndex === 0 ? " primary" : ""}`}
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <aside className="props" aria-label="Project details">
                            <p className="props-title mono">Properties</p>
                            <dl>
                                {project.metrics?.map((metric) => (
                                    <div key={metric.label} className="props-row">
                                        <dt>{metric.label}</dt>
                                        <dd>{metric.value}</dd>
                                    </div>
                                ))}
                                <div className="props-row">
                                    <dt>Built with</dt>
                                    <dd className="props-tech">{project.tech.join(", ")}</dd>
                                </div>
                            </dl>
                        </aside>
                    </div>
                </div>
            </section>

            {project.media && project.media.length > 0 && (
                <ProjectGallery items={project.media} />
            )}
            {project.slug === "tf2-random-map-picker" && <TF2BotPlayground />}

            {(project.problem || project.solution) && (
                <section className="page-container section-block">
                    <div className="grid gap-6 lg:grid-cols-2">
                        {project.problem && (
                            <div className="glass-panel retro-case-study-card retro-case-study-problem p-6 sm:p-8">
                                <h2 className="text-3xl text-white">What needed fixing</h2>
                                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                                    {project.problem}
                                </p>
                            </div>
                        )}

                        {project.solution && (
                            <div className="glass-panel retro-case-study-card retro-case-study-solution p-6 sm:p-8">
                                <h2 className="text-3xl text-white">What I built</h2>
                                <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
                                    {project.solution}
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            )}

            <section className="page-container section-block">
                <div className="section-head">
                    <h2>What it does</h2>
                </div>
                <div className="win">
                    <div className="win-titlebar mono">
                        <span>features.txt</span>
                        <span className="win-controls" aria-hidden="true">_□×</span>
                    </div>
                    <ul className="check-list">
                        {project.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                </div>
            </section>

            {project.technicalHighlights && project.technicalHighlights.length > 0 && (
                <section className="page-container section-block">
                    <div className="section-head">
                        <h2>How it works</h2>
                    </div>
                    <div className="win">
                        <div className="win-titlebar mono">
                            <span>how_it_works.txt</span>
                            <span className="win-controls" aria-hidden="true">_□×</span>
                        </div>
                        <ul className="text-list">
                            {project.technicalHighlights.map((item) => (
                                <li key={item.title}>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {project.challenges && project.challenges.length > 0 && (
                <section className="page-container section-block">
                    <div className="section-head">
                        <h2>Problems I ran into</h2>
                    </div>
                    <div className="win">
                        <div className="win-titlebar mono">
                            <span>bugs_and_fixes.txt</span>
                            <span className="win-controls" aria-hidden="true">_□×</span>
                        </div>
                        <ul className="text-list">
                            {project.challenges.map((item) => (
                                <li key={item.title}>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {project.lessons && project.lessons.length > 0 && (
                <section className="page-container section-block">
                    <div className="section-head">
                        <h2>What I learned</h2>
                    </div>
                    <aside className="sticky-note lessons-note">
                        <ul>
                            {project.lessons.map((lesson) => (
                                <li key={lesson}>{lesson}</li>
                            ))}
                        </ul>
                    </aside>
                </section>
            )}

            <section className="page-container section-block">
                <div className="win">
                    <div className="project-next">
                        <Link href="/#projects">← back to all projects</Link>
                        {nextProject && nextProject.slug !== project.slug && (
                            <Link href={`/projects/${nextProject.slug}`}>
                                next: {nextProject.name} →
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            <footer className="page-container retro-taskbar">
                <Link href="/" className="retro-start mono">▣ start</Link>
                <span className="retro-taskbar-item mono">{project.slug}.exe</span>
                <span className="retro-taskbar-note">Built by Raven. Handmade on the internet ✦</span>
            </footer>
        </main>
    );
}