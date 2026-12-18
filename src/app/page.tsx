import Image from "next/image";
import Link from "next/link";
import CommandPaletteLauncher from "@/components/CommandPaletteLauncher";
import SkillsExplorer from "@/components/SkillsExplorer";
import ActivityTimeline from "@/components/ActivityTimeline";
import LiveProjectStatus from "@/components/LiveProjectStatus";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";
import ThemeToggle from "@/components/ThemeToggle";
import ProjectFolders from "@/components/ProjectFolders";
import Fireflies from "@/components/Fireflies";
import RevealOnScroll from "@/components/RevealOnScroll";
import TaskbarClock from "@/components/TaskbarClock";
import { projects } from "@/data/projects";


export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Fireflies />
      <RevealOnScroll />
      <header className="page-container retro-site-header flex h-20 items-center justify-between">
        <a
          href="#top"
          className="mono retro-brand text-sm font-semibold tracking-[0.22em] text-white"
        >
          RAVEN<span className="text-accent">.</span>
        </a>

        <nav className="portfolio-nav hidden items-center gap-8 text-sm text-[var(--text-secondary)] md:flex">
          <a
            href="#projects"
            className="transition-colors hover:text-white"
          >
            Projects
          </a>

          <a
            href="#skills"
            className="transition-colors hover:text-white"
          >
            Skills
          </a>

          <a
            href="#activity"
            className="transition-colors hover:text-white"
          >
            Activity
          </a>
          <a
            href="#about"
            className="transition-colors hover:text-white"
          >
            About
          </a>

          <a
            href="#contact"
            className="transition-colors hover:text-white"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <CommandPaletteLauncher />
        </div>
      </header>

      <section id="top" className="page-container py-12 sm:py-16">

        <div className="retro-profile-window vine-panel overflow-hidden">
          <div className="retro-profile-titlebar mono">
            <span>Raven / profile</span>
            <span aria-hidden="true">□ ─ ×</span>
          </div>

          {/* Decorative hanging vines */}
          <Image
            src="/decor/vine.svg"
            alt=""
            aria-hidden="true"
            width={120}
            height={420}
            className="panel-vine panel-vine-left"
          />

          <Image
            src="/decor/vine.svg"
            alt=""
            aria-hidden="true"
            width={120}
            height={420}
            className="panel-vine panel-vine-right"
          />

          <div className="retro-profile-grid">
            <div className="retro-avatar-wrap">
              <Image
                src="/avatar_by_sunnycore.png"
                alt="Illustrated avatar of Raven sitting with a peace sign, wearing gold glasses, a black turtleneck and sneakers"
                width={320}
                height={320}
                priority
                className="retro-avatar"
              />
              <span className="mono retro-avatar-caption">avatar_by_sunnycore.png</span>
            </div>

            <div className="retro-profile-copy">
              <p className="mono retro-profile-eyebrow">HELLO, I&apos;M</p>
              <h1>Raven</h1>
              <p className="retro-profile-subtitle">
                coder • crocheter • uhhhh
              </p>
              <p className="retro-profile-bio">
                I make bots, websites, and little apps for the games I play...
                now that my degree is obsolete :)
              </p>
              <Link className="retro-now-building mono" href="/projects/guestbook">
                <span className="retro-now-dot" aria-hidden="true" />
                just released: Guestbook ↗
              </Link>
              <div className="retro-profile-actions">
                <a className="retro-profile-button primary" href="#projects">
                  open projects
                </a>
                <a className="retro-profile-button" href="#contact">
                  get in touch
                </a>
                <a
                  className="retro-profile-button"
                  href="https://github.com/ellipticbean"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github ↗
                </a>
                <a
                  className="retro-profile-button"
                  href="https://ellipticbean.page.gd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sign my guestbook ↗
                </a>
              </div>
            </div>
          </div>
        </div>



        <details className="retro-status-details">
          <summary className="mono">▸ live project status</summary>
          <div className="mt-4 max-w-xl">
            <LiveProjectStatus />
          </div>
        </details>
      </section>

      <section
        id="projects"
        className="page-container border-t border-[var(--border)] py-28"
      >
        <div data-reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mono text-xs uppercase tracking-[0.2em] text-accent">
              C:\\Users\\Raven\\Projects
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Things I&apos;ve built.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--text-secondary)]">
            Bots, utilities, experiments, and web projects built around real
            problems and ideas I wanted to explore.
          </p>
        </div>

        <ProjectFolders projects={projects} />
      </section>
      <div data-reveal>
        <SkillsExplorer />
      </div>
      <div data-reveal>
        <ActivityTimeline />
      </div>
      <section
        id="about"
        className="page-container border-t border-[var(--border)] py-28"
      >
        <div data-reveal className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mono text-xs uppercase tracking-[0.2em] text-accent">
              C:\\Users\\Raven\\About
            </p>

            <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              A little about me.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-[var(--text-secondary)]">
            <p>
              I spent six years in college studying computer science and
              ended up building novelty bots, small websites, and tools for
              the hobbies I spend most of my time on.
            </p>

            <p>
              Outside of coding, I like crocheting, gaming, and collecting
              old books and magazines. I&apos;m usually bouncing between a few
              projects at once, and this portfolio is where I keep them all.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="page-container border-t border-[var(--border)] py-28"
      >
        <div data-reveal className="glass-panel relative overflow-hidden rounded-[var(--radius-xl)] p-8 sm:p-12">
          <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-accent opacity-10 blur-[90px]" />

          <div className="relative max-w-2xl">
            <p className="mono text-xs uppercase tracking-[0.2em] text-accent">
              Contact
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Have a project in mind?
            </h2>

            <p className="mt-6 text-base leading-8 text-[var(--text-secondary)]">
              I&apos;m open to building custom Discord bots, websites, web tools,
              and automations. Tell me a little about what you&apos;re looking for
              and we can talk through the details.
            </p>

            <div className="mt-10">
              <ProjectInquiryForm />
            </div>
            <p className="mt-6 text-sm text-[var(--text-muted)]">
              Prefer a normal email?{" "}
              <a
                href="mailto:ravenberries@proton.me"
                className="text-accent transition hover:text-accent-bright"
              >
                ravenberries@proton.me
              </a>
              . You can also find my code on{" "}
              <a
                href="https://github.com/ellipticbean"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent transition hover:text-accent-bright"
              >
                GitHub
              </a>
              , or just say hi in my{" "}
              <a
                href="https://ellipticbean.page.gd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent transition hover:text-accent-bright"
              >
                guestbook
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <footer className="page-container retro-taskbar">
        <a href="#top" className="retro-start mono">▣ start</a>
        <span className="retro-taskbar-item mono">raven.exe</span>
        <a
          className="retro-taskbar-item retro-taskbar-link mono"
          href="https://github.com/ellipticbean"
          target="_blank"
          rel="noopener noreferrer"
        >
          github
        </a>
        <a
          className="retro-taskbar-item retro-taskbar-link mono"
          href="https://ellipticbean.page.gd/"
          target="_blank"
          rel="noopener noreferrer"
        >
          guestbook
        </a>
        <span className="retro-taskbar-note">Built by Raven. Handmade on the internet ✦</span>
        <TaskbarClock />
      </footer>
    </main>
  );
}