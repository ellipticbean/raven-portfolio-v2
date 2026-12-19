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
import { activity } from "@/data/activity";

const lastUpdated = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
  new Date(`${activity.map((item) => item.date).sort().at(-1)}T00:00:00`),
);


export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Fireflies />
      <RevealOnScroll />
      <header className="page-container retro-site-header flex items-center justify-between">
        <a
          href="#top"
          className="mono retro-brand text-sm font-semibold tracking-[0.22em] text-white"
        >
          RAVEN<span className="text-accent">.</span>
        </a>

        <nav className="portfolio-nav hidden items-center md:flex" aria-label="Sections">
          <a href="#projects"><u>P</u>rojects</a>
          <a href="#skills"><u>T</u>ools</a>
          <a href="#activity"><u>C</u>hangelog</a>
          <a href="#about"><u>A</u>bout</a>
          <a href="#contact"><u>S</u>ay hi</a>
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
            <span className="win-controls" aria-hidden="true">_□×</span>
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
                I make bots, websites, and random apps for myself. Certified AI slop hater.
              </p>
              <Link className="retro-now-building mono" href="/projects/popcornfilmz-premid">
                <span className="retro-now-dot" aria-hidden="true" />
                new: PopcornFilmz activity for PreMiD ↗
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

      <section id="projects" className="page-container section-block">
        <div data-reveal className="section-head">
          <h2>Stuff I&apos;ve made</h2>
          <p>
            Bots, websites and desktop apps, sorted into folders. Open a folder
            to see what&apos;s inside.
          </p>
        </div>

        <div className="win">
          <div className="win-titlebar mono">
            <span>C:\Users\Raven\Projects</span>
            <span className="win-controls" aria-hidden="true">_□×</span>
          </div>
          <div className="win-body">
            <ProjectFolders projects={projects} />
          </div>
        </div>
      </section>
      <div data-reveal>
        <SkillsExplorer />
      </div>
      <div data-reveal>
        <ActivityTimeline />
      </div>
      <section id="about" className="page-container section-block">
        <div data-reveal className="section-head">
          <h2>About me</h2>
        </div>

        <div data-reveal className="about-wrap">
          <div className="win win-paper">
            <div className="win-titlebar mono">
              <span>about_me.txt - Notepad</span>
              <span className="win-controls" aria-hidden="true">_□×</span>
            </div>
            <div className="notepad-menu" aria-hidden="true">
              <span>File</span>
              <span>Edit</span>
              <span>Format</span>
              <span>Help</span>
            </div>
            <div className="win-body">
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

          <aside className="sticky-note" aria-label="Things I'm into">
            <h3>things i&apos;m into</h3>
            <ul>
              <li>crochet</li>
              <li>the sims 4</li>
              <li>tf2</li>
              <li>music (and tidy tags)</li>
              <li>old books &amp; magazines</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="contact" className="page-container section-block">
        <div data-reveal className="section-head">
          <h2>Say hi</h2>
          <p>
            I&apos;m open to making custom Discord bots, websites, small tools and
            automations. Tell me a bit about what you have in mind and we can
            figure out the details. I will NOT use AI for my code, so don&apos;t even ask.
            The only AI used is for pull requests and such, like coderabbit.
          </p>
        </div>

        <div data-reveal className="win max-w-3xl">
          <div className="win-titlebar mono">
            <span>new_message.txt</span>
            <span className="win-controls" aria-hidden="true">_□×</span>
          </div>
          <div className="p-6 sm:p-8">
            <div className="max-w-2xl">
              <ProjectInquiryForm />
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
        </div>
      </section>

      <div className="page-container">
        <div className="badge-row">
          <a className="badge-88 badge-guestbook" href="https://ellipticbean.page.gd/" target="_blank" rel="noopener noreferrer">
            <span className="b-icon" aria-hidden="true">✎</span>
            <span className="b-text">guestbook<small>sign it!</small></span>
          </a>
          <a className="badge-88 badge-github" href="https://github.com/ellipticbean" target="_blank" rel="noopener noreferrer">
            <span className="b-icon" aria-hidden="true">★</span>
            <span className="b-text">github<small>my code</small></span>
          </a>
          <a className="badge-88 badge-mail" href="mailto:ravenberries@proton.me">
            <span className="b-icon" aria-hidden="true">✉</span>
            <span className="b-text">email<small>say hi</small></span>
          </a>
          <a className="badge-88 badge-raven" href="#top">
            <span className="b-icon" aria-hidden="true">✦</span>
            <span className="b-text">raven.exe<small>back to top</small></span>
          </a>
        </div>
        <p className="last-updated mono">last updated {lastUpdated}</p>
      </div>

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
