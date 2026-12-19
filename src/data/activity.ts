export type ActivityItem = {
  date: string;
  type: "release" | "project" | "update";
  title: string;
  description: string;
  project?: string;
  version?: string;
  href?: string;
};

export const activity: ActivityItem[] = [
  {
    date: "2026-12-19",
    type: "project",
    title: "Sent a PopcornFilmz activity to PreMiD",
    description:
      "Wrote a PreMiD activity that shows what I'm watching on PopcornFilmz in my Discord status, and opened a pull request to add it to PreMiD's store.",
    project: "PopcornFilmz for PreMiD",
    version: "v1.0.0",
    href: "/projects/popcornfilmz-premid",
  },
  {
    date: "2026-12-18",
    type: "release",
    title: "Guestbook is live",
    description:
      "Added an old-school PHP guestbook to the portfolio. Visitors can leave a note, and I publish and reply to each one.",
    project: "Guestbook",
    version: "v1.0.0",
    href: "/projects/guestbook",
  },
  {
    date: "2026-12-18",
    type: "release",
    title: "HiveCheck released",
    description:
      "Put out a small Ruby tool that checks my MusicBee library for missing album art and messy tags, with a report that draws the whole library as a shelf of album spines.",
    project: "HiveCheck",
    version: "v1.0.0",
    href: "/projects/hivecheck",
  },
  {
    date: "2026-12-18",
    type: "release",
    title: "DiscoBee released",
    description:
      "Put out my own fork of the DiscordBee plugin for MusicBee, with album covers that load again, a \"Listening to\" status with a progress bar, and a rewritten Discord connection.",
    project: "DiscoBee",
    version: "v1.0.0",
    href: "/projects/discobee",
  },
  {
    date: "2026-12-08",
    type: "release",
    title: "Sims Challenge Roller launched",
    description:
      "Put out a free web page that rolls random Sims 4 challenges: a Sim, a legacy, a build or a classic challenge, with keep and reroll on every line and room for your own mods.",
    project: "Sims Challenge Roller",
    href: "/projects/sims-challenge-roller",
  },
  {
    date: "2026-12-07",
    type: "release",
    title: "S4 Mod Toolkit released",
    description:
      "Put out a free Sims 4 mod manager that tracks mods from any site, with a health check, conflict finder, profiles, a 50/50 finder and a first-run walkthrough.",
    project: "S4 Mod Toolkit",
    version: "v1.2.1",
    href: "/projects/s4-mod-toolkit",
  },
  {
    date: "2026-10-12",
    type: "release",
    title: "Scrobble City public beta launched",
    description:
      "Released a cozy pixel-art world built from public Last.fm listening history, with seven neighborhoods, the Music Time Machine, fictional records, and collectible achievements.",
    project: "Scrobble City",
    version: "v0.9.2 beta",
    href: "/projects/scrobble-city",
  },
  {
    date: "2026-09-30",
    type: "project",
    title: "Started building Raven Portfolio v2",
    description:
      "A complete rebuild of my developer portfolio with interactive project pages, command navigation, live project data, and a more advanced developer-focused interface.",
    project: "Raven Portfolio v2",
  },
  {
    date: "2026-09-30",
    type: "release",
    title: "Creator Commission Manager released",
    description:
      "Initial public release of my Discord commission-management bot for artists, crafters, and other creators.",
    project: "Creator Commission Manager",
    version: "v1.0.0",
    href: "/projects/creator-commission-manager",
  },
  {
    date: "2026-09-30",
    type: "update",
    title: "Creator Commission Manager submitted to Top.gg",
    description:
      "Prepared the bot for public discovery with global commands, documentation, privacy and terms pages, and a public installation flow.",
    project: "Creator Commission Manager",
    href: "/projects/creator-commission-manager",
  },
];