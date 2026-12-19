export type ProjectMetric = {
    label: string;
    value: string;
};
export type ProjectMedia = {
    src: string;
    alt: string;
    caption?: string;
};
export type ProjectSection = {
    title: string;
    description: string;
};

export type ProjectCategory = "Bots" | "Websites" | "Desktop Apps" | "Other Projects";

export type Project = {
    slug: string;
    category?: ProjectCategory;
    name: string;
    isNew?: boolean;
    type: string;
    description: string;
    tech: string[];
    // What each tool from `tech` was used for in this project (shown on the tools chart)
    techNotes?: Record<string, string>;
    status: string;
    summary: string;
    features: string[];

    problem?: string;
    solution?: string;

    metrics?: ProjectMetric[];
    media?: ProjectMedia[];
    technicalHighlights?: ProjectSection[];

    challenges?: ProjectSection[];

    lessons?: string[];

    links?: {
        label: string;
        href: string;
    }[];
};

export const projects: Project[] = [
    {
        slug: "popcornfilmz-premid",
        category: "Other Projects",
        name: "PopcornFilmz for PreMiD",
        isNew: true,
        type: "PreMiD Activity",
        description:
            "Shows what I'm watching on PopcornFilmz in my Discord status: the movie or show, the episode, the poster and how much time is left. Sent to PreMiD so anyone can add it from their store.",
        tech: ["TypeScript", "PreMiD", "Discord RPC"],
        techNotes: {
            "TypeScript": "The whole activity: reading the page and the video player, cleaning up titles and picking the right poster.",
            "PreMiD": "The browser extension that runs the activity. Its command-line tool builds it, checks it and reloads it while I test.",
            "Discord RPC": "PreMiD passes the status to the Discord app as \"Watching\", with a play/pause icon and a progress bar.",
        },
        status: "In review",
        summary:
            "I already use PreMiD to show what I'm doing on other sites, but PopcornFilmz didn't have an activity. So I wrote one and sent it to PreMiD's official collection.",
        features: [
            "\"Watching\" status with the title, poster and time left",
            "Season and episode for shows",
            "Play and pause icons that follow the player",
            "Browsing, search, genre and movie pages get their own status",
            "Privacy mode that hides what I'm watching",
            "Settings for covers, timestamps, browsing status and a link button",
            "Uses PreMiD's shared translations, so it works in other languages",
        ],
        problem:
            "The video plays inside an embedded player from another site, so the PopcornFilmz page can't see it. The site also switches movies without reloading, which leaves the last movie's poster and details behind.",
        solution:
            "A second script runs inside the player and passes the playback back to the activity. Titles come from the tab title, cleaned up, and a poster is only used when it's labelled with what's actually playing. Anything left over from the last movie gets ignored.",
        metrics: [
            { label: "Language", value: "TypeScript" },
            { label: "Settings", value: "6" },
            { label: "Status", value: "In review" },
            { label: "Price", value: "Free" },
        ],
        media: [
            {
                src: "/projects/popcornfilmz-premid/watching.png",
                alt: "Discord activity card reading Watching PopcornFilmz, with the popcorn logo, the movie Hershey and a progress bar at 07:37 of 1:47:54",
                caption: "Watching a movie: the title, a play icon and how far in I am.",
            },
            {
                src: "/projects/popcornfilmz-premid/privacy.png",
                alt: "Discord activity card reading Watching PopcornFilmz and Watching a series, with a progress bar and no title",
                caption: "Privacy mode hides the title but keeps the progress bar.",
            },
            {
                src: "/projects/popcornfilmz-premid/browsing.png",
                alt: "Discord activity card reading Watching PopcornFilmz and Viewing home page, with a timer at 0:05",
                caption: "An early test while browsing the home page.",
            },
        ],
        technicalHighlights: [
            {
                title: "Reading a player on another site",
                description:
                    "The movie plays in a frame from another site that the page can't look inside. A small script runs in that frame, finds the main video (skipping short ads) and sends its time, length and pause state to the activity.",
            },
            {
                title: "Clean titles",
                description:
                    "Tab titles like \"Watch Hershey online on PopcornFilmz\" become just \"Hershey\". Season and episode numbers come from the address or the title, in whatever format the page uses.",
            },
            {
                title: "Never the wrong poster",
                description:
                    "The activity remembers which movie each image belonged to, so a poster left over from the last movie is never shown for the next one. If nothing matches, it shows the PopcornFilmz logo instead.",
            },
            {
                title: "Passing PreMiD's checks",
                description:
                    "PreMiD's validator, linting, a DMCA check and an automated code review all run on every change. I fixed everything the review flagged before it went to the maintainers.",
            },
        ],
        challenges: [
            {
                title: "A site that blocks developer tools",
                description:
                    "PopcornFilmz blocks the browser's developer tools, so I couldn't just inspect the player. I had the activity print the player's address in my own Discord status instead, then locked it to that site.",
            },
            {
                title: "Switching movies without reloading",
                description:
                    "Going from one movie to the next kept the old poster and the old timer for a few seconds. The fix ignores the previous player for a moment and only trusts images labelled with the new title.",
            },
        ],
        lessons: [
            "Testing on the real site caught things no amount of guessing would have.",
            "Contributing to someone else's project means following their rules exactly, down to the commit messages.",
        ],
        links: [
            { label: "Pull request", href: "https://github.com/PreMiD/Activities/pull/11665" },
            { label: "Source", href: "https://github.com/ellipticbean/Activities/tree/feat/popcornfilmz/websites/P/PopcornFilmz" },
        ],
    },
    {
        slug: "guestbook",
        category: "Websites",
        name: "Guestbook",
        isNew: true,
        type: "PHP Web App",
        description:
            "An old-school guestbook for this portfolio, written in PHP. Visitors leave a name, an optional website and a note, and I publish and reply to each one.",
        tech: ["PHP", "SQLite", "HTML/CSS", "JavaScript", "GitHub Actions", "InfinityFree"],
        techNotes: {
            "PHP": "The whole guestbook: the sign form, the spam checks, the admin page and the JSON feed.",
            "SQLite": "Keeps every note in one small file, so there's no database server to set up.",
            "HTML/CSS": "The cream window over the pixel forest, matching this portfolio.",
            "JavaScript": "One small script that asks before deleting a note.",
            "GitHub Actions": "Runs the tests on two PHP versions for every change.",
            "InfinityFree": "Free PHP hosting, since Cloudflare Workers can't run PHP.",
        },
        status: "Live",
        summary:
            "Personal sites used to have guestbooks, and mine has a retro desktop look, so it needed one. Cloudflare Workers can't run PHP, so it lives on its own free host.",
        features: [
            "Sign form with name, optional website and message",
            "New notes wait until I publish them",
            "My replies show under each note",
            "Spam protection without a captcha",
            "Visitors' IP addresses are never stored",
            "Everything visitors type is shown safely, never as code",
            "Notes in a single SQLite file",
            "JSON feed of the latest notes",
        ],
        problem:
            "A guestbook is open to anyone on the internet, so it has to keep out spam bots and stop anyone from sneaking code onto the page, without making real visitors solve a captcha.",
        solution:
            "Bots get caught by a hidden field only they fill in, a minimum time on the page and a signed form token. People can sign once a minute and five times a day, and every note waits for me to publish it.",
        metrics: [
            { label: "Language", value: "PHP 8" },
            { label: "Database", value: "SQLite" },
            { label: "Tests", value: "33 checks" },
            { label: "Price", value: "Free" },
        ],
        media: [
            {
                src: "/projects/guestbook/guestbook.png",
                alt: "The guestbook page: a cream window with a green title bar titled Guestbook, a short invitation to leave a note, and a sign form with name, optional website and message boxes",
                caption: "The guestbook, ready for its first note.",
            },
            {
                src: "/projects/guestbook/admin.png",
                alt: "The guestbook's admin page in a cream window with a green title bar, showing one waiting note with a reply box and Save reply, Publish, Hide and Delete buttons",
                caption: "The admin page, where I publish, hide and reply to notes.",
            },
        ],
        technicalHighlights: [
            {
                title: "Spam protection without a captcha",
                description:
                    "The form carries a signed timestamp, so notes sent too fast or with a forged form are dropped, and a hidden field catches bots that fill in everything.",
            },
            {
                title: "Private by default",
                description:
                    "IP addresses are only kept as a scrambled hash for the rate limits, and the settings and notes folders are locked away from the web.",
            },
            {
                title: "Tested on a real server",
                description:
                    "A test script runs the guestbook on PHP's built-in server and checks signing, the spam filters, safe display, the admin page and the JSON feed.",
            },
        ],
        challenges: [
            {
                title: "Hosting PHP next to a Workers site",
                description:
                    "This portfolio runs on Cloudflare Workers, which can't run PHP, so the guestbook lives on a free PHP host and the portfolio links to it.",
            },
        ],
        lessons: [
            "Anything open to the whole internet needs spam protection from day one.",
            "Old-school tools like PHP and SQLite are still a quick way to put something small online.",
        ],
        links: [
            { label: "Sign it", href: "https://ellipticbean.page.gd/" },
            { label: "GitHub", href: "https://github.com/ellipticbean/guestbook" },
        ],
    },
    {
        slug: "hivecheck",
        category: "Desktop Apps",
        name: "HiveCheck",
        isNew: true,
        type: "Command-line Tool",
        description:
            "A small Ruby tool that scans a music library for missing album art and messy tags, then makes a report you can work through album by album. Made for MusicBee, but it works on any music folder.",
        tech: ["Ruby", "HTML/CSS", "JavaScript", "GitHub Actions"],
        techNotes: {
            "Ruby": "The whole tool: reading tags, running the checks and writing the reports.",
            "HTML/CSS": "The report, a single page that opens offline.",
            "JavaScript": "The report's shelf, filters, search and done checkboxes.",
            "GitHub Actions": "Runs the tests on Windows and Linux and publishes the download zip.",
        },
        status: "Released",
        summary:
            "My music library has over 2,000 tracks. I wanted one list of every album with a missing cover, a tiny cover or tags that make MusicBee split it in two.",
        features: [
            "18 checks for album art, tags, album artists, track numbers and years",
            "Reads MP3, FLAC, M4A, Ogg Vorbis, Opus, WAV and WMA",
            "Finds covers embedded in the files or saved in the album folder",
            "Report draws the whole library as a shelf of album spines",
            "Filters, search and a \"how to fix it\" tip for every kind of problem",
            "Tick albums off as done while you fix them",
            "Optional CSV export for Excel or Google Sheets",
            "Drag your music folder onto HiveCheck.cmd to run it",
            "Only reads your files, never changes them",
        ],
        problem:
            "MusicBee shows a blank square for albums without art and splits an album in two when its tracks disagree on the album artist. Finding those by scrolling through hundreds of albums takes forever.",
        solution:
            "HiveCheck reads the tags and cover art of every file, groups the tracks into albums and checks each album. Problems are sorted from serious to optional, so I can fix the missing covers first and leave the missing genres for later.",
        metrics: [
            { label: "Checks", value: "18" },
            { label: "Formats", value: "7" },
            { label: "Dependencies", value: "Ruby only" },
            { label: "Price", value: "Free" },
        ],
        media: [
            {
                src: "/projects/hivecheck/report.png",
                alt: "HiveCheck report for my D:\\Music folder, 2,115 tracks in 924 albums, with every album drawn as a spine on a dark shelf colored red, amber or gray, filters on the left and the albums to fix on the right",
                caption: "The report for my own library. Every album is a spine on the shelf, colored by how much work it needs.",
            },
            {
                src: "/projects/hivecheck/filter.png",
                alt: "The report showing only album artist problems, with a How to fix it tip in the sidebar and three Metallica files missing an album artist listed under the album",
                caption: "Picking a kind of problem shows only those albums, with a tip on how to fix it and the files that need it.",
            },
            {
                src: "/projects/hivecheck/terminal.png",
                alt: "Command window after a scan: 2,115 tracks in 924 albums scanned in 13.6 seconds, a count of albums for each check, and the ten albums to look at first",
                caption: "The command window shows a summary and the albums to fix first.",
            },
        ],
        technicalHighlights: [
            {
                title: "Reading tags without extra installs",
                description:
                    "HiveCheck ships with the wahwah tag reader inside it, plus a small add-on so it also finds cover art in Ogg and Opus files. Installing Ruby is the only setup.",
            },
            {
                title: "Image sizes from the first few bytes",
                description:
                    "To flag small covers, HiveCheck reads the width and height straight from the JPEG, PNG, GIF, BMP or WebP header instead of loading the whole picture.",
            },
            {
                title: "One file for the report",
                description:
                    "The report is a single HTML file with its data inside it. It opens offline, and the done checkboxes are saved in the browser.",
            },
            {
                title: "A test library made of real files",
                description:
                    "A script builds a small library of real MP3, FLAC, M4A, Opus and Ogg files with one album for each kind of problem. GitHub Actions runs the tests on Windows and Linux.",
            },
        ],
        challenges: [
            {
                title: "Too many false alarms",
                description:
                    "The first run on my own library flagged gaps in over 300 albums, mostly ones where I only have a few of the songs. Now gaps are only flagged on albums that are mostly complete, and covers count as small below 400px instead of 500px.",
            },
            {
                title: "Windows line endings",
                description:
                    "The CSV export came out with doubled line breaks on Windows. Writing the file in binary mode fixed it.",
            },
        ],
        lessons: [
            "Running it on my real library showed which checks were too picky. The test library never could.",
            "A report is only useful if most of what it flags is worth fixing.",
        ],
        links: [
            { label: "Download", href: "https://github.com/ellipticbean/HiveCheck/releases/latest" },
            { label: "GitHub", href: "https://github.com/ellipticbean/HiveCheck" },
        ],
    },
    {
        slug: "discobee",
        category: "Desktop Apps",
        name: "DiscoBee",
        isNew: true,
        type: "MusicBee Plugin",
        description:
            "A MusicBee plugin that shows what I'm playing on my Discord profile, with the album cover and a live progress bar. It's my own fork of DiscordBee, with the cover art and the Discord connection rebuilt.",
        tech: ["C#", ".NET Framework", "WinForms", "Discord RPC", "GitHub Actions"],
        techNotes: {
            "C#": "The whole plugin, from reading what MusicBee is playing to finding the cover.",
            ".NET Framework": "What MusicBee plugins run on. DiscoBee only uses what comes with it, so it's a single DLL.",
            "WinForms": "The settings window and the status window.",
            "Discord RPC": "Talks to the Discord app over its local pipe to set the \"Listening to\" status.",
            "GitHub Actions": "Builds the plugin on Windows and publishes a release for each new version.",
        },
        status: "Released",
        summary:
            "DiscordBee stopped showing album covers, then stopped showing up on Discord at all. So I forked it and rebuilt the parts that broke.",
        features: [
            "\"Listening to\" status with the album cover and a progress bar",
            "Finds covers on iTunes, Deezer and MusicBrainz by artist and album",
            "Uploads MusicBee's own artwork when an album isn't found online",
            "Remembers every cover, so each album is only looked up once",
            "Choose what the member list shows: app name, artist or song",
            "Custom text lines with placeholders for any tag",
            "Optional profile button, like a Last.fm link for the song",
            "Reconnects on its own when Discord restarts",
            "Status window and log that show what Discord said back",
            "A single DLL with nothing else to install",
        ],
        problem:
            "DiscordBee uploaded every album cover to Imgur, and those covers stopped loading. The time bar broke after a Discord update, and the plugin hasn't been updated since 2023.",
        solution:
            "DiscoBee looks the cover up online by artist and album and gives Discord a direct link to it. It only uploads MusicBee's own artwork when nothing matches. I rewrote the Discord connection from scratch so it doesn't depend on outdated libraries.",
        metrics: [
            { label: "Platform", value: "Windows" },
            { label: "Cover sources", value: "3 + upload" },
            { label: "Dependencies", value: "None" },
            { label: "Price", value: "Free" },
        ],
        media: [
            {
                src: "/projects/discobee/playing.png",
                alt: "Discord activity card reading Listening to DiscoBee, with the Agents of Fortune album cover, the song (Don't Fear) The Reaper by Blue Öyster Cult, and a progress bar",
                caption: "What shows on my Discord profile while a song plays: cover, song, artist, album and a progress bar.",
            },
            {
                src: "/projects/discobee/paused.png",
                alt: "The same Discord activity card while paused, with a pause icon on the album cover",
                caption: "When I pause, a pause icon appears on the cover.",
            },
            {
                src: "/projects/discobee/member-list.png",
                alt: "Discord member list entry for Raven showing Blue Öyster Cult under the name",
                caption: "In the member list, the artist shows right under my name.",
            },
            {
                src: "/projects/discobee/settings.png",
                alt: "DiscoBee settings window with a Discord-style preview of the activity card and options for activity type, album covers and more",
                caption: "The settings window. The top half is laid out like the Discord card, so it's clear where each line ends up.",
            },
        ],
        technicalHighlights: [
            {
                title: "Talking to Discord directly",
                description:
                    "Instead of using an outdated library, DiscoBee speaks Discord's local pipe protocol itself: handshake, presence updates, ping/pong and reconnecting. When updates come in quickly, only the newest one is sent.",
            },
            {
                title: "Matching covers by name",
                description:
                    "Artist and album names are cleaned up (accents, \"Deluxe Edition\", \"feat.\" credits) and scored, so a tribute album or \"Disc 2\" never beats the real album.",
            },
            {
                title: "No extra DLLs",
                description:
                    "Everything uses what already comes with .NET Framework on Windows, so the whole plugin is one file you drop into MusicBee's Plugins folder.",
            },
            {
                title: "Testing without Windows",
                description:
                    "A fake MusicBee feeds the real plugin code and a fake Discord sits on the other end of the pipe. 80 checks cover exactly what Discord would receive.",
            },
            {
                title: "Automatic releases",
                description:
                    "A GitHub Actions workflow builds the plugin on Windows and publishes a download zip for every version tag.",
            },
        ],
        challenges: [
            {
                title: "Fixing the time bar",
                description:
                    "The old plugin sent times in seconds, but Discord expects milliseconds. Sending milliseconds with both a start and an end time brought the progress bar back.",
            },
            {
                title: "Noticing when you skip ahead",
                description:
                    "MusicBee doesn't send an event when you seek, so DiscoBee compares the clock with the player every two seconds and updates the bar when they drift apart.",
            },
        ],
        lessons: [
            "Logging what the other side actually replies saves a lot of guessing.",
            "Open-source projects make a great head start, as long as the original author gets credit.",
        ],
        links: [
            { label: "Download", href: "https://github.com/ellipticbean/DiscoBee/releases/latest" },
            { label: "GitHub", href: "https://github.com/ellipticbean/DiscoBee" },
        ],
    },
    {
        slug: "s4-mod-toolkit",
        category: "Desktop Apps",
        name: "S4 Mod Toolkit",
        isNew: true,
        type: "Desktop App",
        description:
            "A free Sims 4 mod manager that keeps track of mods from any site, not just CurseForge. Comes with a health check, conflict finder, profiles, a 50/50 broken-mod finder and an error log reader.",
        tech: ["Python", "JavaScript", "HTML/CSS", "GitHub Actions"],
        techNotes: {
            "Python": "The local server, the .package reader and every mod check, using only the standard library.",
            "JavaScript": "The interface: the mod list, filters, bulk editing and the downloads inbox.",
            "HTML/CSS": "The whole interface lives in one HTML file that opens in the browser.",
            "GitHub Actions": "Builds the Windows .exe with PyInstaller and publishes a release when the version changes.",
        },
        status: "Released",
        summary:
            "My Mods folder had over 9,000 files and the usual mod manager only knew where the CurseForge ones came from. So I made my own that works with everything.",
        features: [
            "On/off switch for every mod, with search, filters and bulk editing",
            "Works out where each download came from, on any site",
            "Groups mods by creator so one link covers a whole folder",
            "Downloads inbox that unzips, sorts and updates mods in place",
            "Health check with one-click fixes",
            "Conflict finder for packages and script mods",
            "Profiles for switching between mod setups",
            "50/50 finder that does the file moving for you",
            "Error log reader that points at the likely culprit",
            "Cache cleaner, backups and a first-run walkthrough",
        ],
        problem:
            "The popular Sims 4 Mod Manager mostly tracks mods installed through CurseForge. Most CC comes from Patreon, Tumblr, TSR and a dozen other places, so a big Mods folder ends up full of files nobody remembers the source of, and finding a broken mod after a patch means a lot of manual folder shuffling.",
        solution:
            "S4 Mod Toolkit reads every .package and .ts4script file directly, tracks sources from any website, and wraps the usual troubleshooting chores (health checks, conflicts, the 50/50 method, error logs) into one program. It runs locally and opens in the browser, so it needs nothing but Python, or the prebuilt .exe.",
        metrics: [
            { label: "Platform", value: "Windows" },
            { label: "Tested on", value: "9,457 mods" },
            { label: "Dependencies", value: "None" },
            { label: "Price", value: "Free" },
        ],
        media: [
            {
                src: "/projects/s4-mod-toolkit/my-mods.png",
                alt: "S4 Mod Toolkit mod list with on/off switches",
                caption: "Every mod in one list, with its type, creator and source.",
            },
            {
                src: "/projects/s4-mod-toolkit/creators-sources.png",
                alt: "S4 Mod Toolkit creators and sources screen",
                caption: "Mods grouped by creator, so one link covers a whole folder.",
            },
            {
                src: "/projects/s4-mod-toolkit/health-check.png",
                alt: "S4 Mod Toolkit health check results",
                caption: "The health check finds common problems and fixes most of them in one click.",
            },
            {
                src: "/projects/s4-mod-toolkit/downloads-inbox.png",
                alt: "S4 Mod Toolkit downloads inbox",
                caption: "New downloads get unzipped, sorted and installed, or swapped in as updates.",
            },
        ],
        technicalHighlights: [
            {
                title: "Reading Sims 4 package files directly",
                description:
                    "Parses the DBPF index inside each .package file to tell CAS, build/buy and gameplay mods apart, spot Sims 3 files and broken downloads, and find resources that two mods both override.",
            },
            {
                title: "Source tracking from any site",
                description:
                    "Windows keeps a note of the page every download came from. The toolkit reads it, so links fill in automatically whether a mod came from Patreon, TSR or anywhere else.",
            },
            {
                title: "Local web UI with no dependencies",
                description:
                    "A small Python server that only listens on 127.0.0.1 behind a random token, with the whole interface in one HTML file. Only the standard library is used.",
            },
            {
                title: "Automatic releases",
                description:
                    "A GitHub Actions workflow builds the Windows .exe with PyInstaller and publishes a release whenever the version number changes.",
            },
        ],
        challenges: [
            {
                title: "Thousands of files without sources",
                description:
                    "Existing mods had lost their download info when they were unzipped. Grouping by creator folder and file-name tag, plus importing what the old mod manager had saved, cut thousands of files down to a few hundred groups.",
            },
            {
                title: "Keeping it fast at 9,000+ mods",
                description:
                    "Early versions re-checked every file once per group. Reworking the creator fill-in into a single pass took it from a long freeze to under a second.",
            },
        ],
        lessons: [
            "Testing against a real, messy Mods folder found problems that clean test data never would.",
            "Small bits of feedback, like a spinner and a 'Done' message, matter as much as speed.",
        ],
        links: [
            { label: "Download", href: "https://github.com/ellipticbean/S4ModToolkit/releases/latest" },
            { label: "GitHub", href: "https://github.com/ellipticbean/S4ModToolkit" },
        ],
    },
    {
        slug: "scrobble-city",
        category: "Websites",
        name: "Scrobble City",
        type: "Interactive Web App",
        description:
            "A cozy, explorable pixel-art city generated from a listener's public Last.fm history. The top 100 artists become buildings across seven themed neighborhoods, with musical stories, time travel, collectible records, and playful comparisons.",
        tech: ["React", "TypeScript", "Vite", "Last.fm API", "GitHub Pages"],
        techNotes: {
            "React": "The city map, the buildings, the shops and the menus.",
            "TypeScript": "The whole app, including turning artist ranks into the same city every time.",
            "Vite": "Builds the app and runs it while I work on it.",
            "Last.fm API": "Top artists and listening history that the city is built from.",
            "GitHub Pages": "Hosts the site.",
        },
        status: "Live Beta",
        summary:
            "Every artist is a building, and every scrobble tells a story. Scrobble City turns listening statistics into a tiny musical world worth exploring.",
        features: [
            "Seven themed neighborhoods populated by your top 100 artists",
            "Clickable artist buildings, wandering citizens, and rotating town events",
            "Music Time Machine for exploring earlier months and years",
            "Census Office comparisons of listening trends across years",
            "Music Taste Matchmaking Agency for comparing Last.fm users",
            "Department of Musical Affairs with tongue-in-cheek listening judgments",
            "The Needle & Nook record shop with fictional collectible artist records",
            "Visitor Passport, 14 achievements, and exportable local progress",
            "Mobile-friendly map, atmosphere controls, and accessible keyboard navigation",
        ],
        problem:
            "I love looking through Last.fm stats, but most listening-history tools are just charts and lists. I wanted something with a little more personality, where exploring your music feels like doing something fun instead of reading another spreadsheet.",
        solution:
            "So I built a little pixel-art town around your public Last.fm history. Your top artists become buildings, and you can explore neighborhoods, look back at earlier listening habits, compare music with friends, and collect imaginary records along the way.",
        metrics: [
            { label: "Artist buildings", value: "100" },
            { label: "Neighborhoods", value: "7" },
            { label: "Achievements", value: "14" },
            { label: "Release", value: "v0.9.2 beta" },
        ],
        media: [
            {
                src: "/projects/scrobble-city/city-preview.png",
                alt: "Scrobble City's pixel-art map featuring pastel artist buildings, grassy paths, and whimsical musical landmarks",
                caption: "The central neighborhood, where artist rankings become buildings and music statistics become a world.",
            },
        ],
        technicalHighlights: [
            {
                title: "Public Last.fm integration",
                description:
                    "Fetches public top-artist charts and historical listening information using the Last.fm API. Artist data is cached locally to avoid unnecessary repeat requests while exploring.",
            },
            {
                title: "Deterministic world generation",
                description:
                    "Transforms ranked artist data into a consistent 100-building city organized into seven themed districts with varied architecture and story elements.",
            },
            {
                title: "Local-first collectibles",
                description:
                    "Persists passport stamps, achievements, and fictional records in the browser, with an option to export and restore progress without creating a Scrobble City account.",
            },
            {
                title: "Tested public release",
                description:
                    "Built with React, TypeScript, and Vite, with automated data-storage tests, lint checks, responsive UI testing, and manual GitHub Pages deployment.",
            },
        ],
        challenges: [
            {
                title: "Turning data into a coherent place",
                description:
                    "Artist ranks needed to feel meaningful without making every building look identical or overwhelming the user with an enormous map.",
            },
            {
                title: "Keeping Last.fm requests reasonable",
                description:
                    "Exploring neighborhoods and revisiting time periods should reuse cached data where appropriate instead of requesting the same charts repeatedly.",
            },
        ],
        lessons: [
            "Whimsical UI can communicate real data when there is a consistent visual system behind it.",
            "Small interactions and collectibles give users reasons to return without requiring a backend account.",
            "A responsive, keyboard-friendly experience needs to be considered even for a visual map.",
        ],
        links: [
            { label: "Visit Scrobble City", href: "https://ellipticbean.github.io/scrobble-city/" },
            { label: "View Source", href: "https://github.com/ellipticbean/scrobble-city" },
        ],
    },

    {
        slug: "scrobble-garden",
        category: "Websites",
        name: "Scrobble Garden",
        type: "Interactive Web App",
        description:
            "A bioluminescent music garden that turns public Last.fm listening history into living plants. Explore artist growth, recent scrobbles, and listening patterns through an interactive forest.",

        tech: [
            "React",
            "TypeScript",
            "Vite",
            "Python",
            "FastAPI",
            "SQLite",
            "Last.fm API",
            "GitHub Pages",
        ],
        techNotes: {
            "React": "The garden, plant details, time periods and demo mode.",
            "TypeScript": "The frontend, including turning artist data into plants.",
            "Vite": "Builds the frontend and runs it while I work on it.",
            "Python": "A local service for XP calculations and other processing.",
            "FastAPI": "The local service the garden talks to.",
            "SQLite": "Keeps the sync history for reports.",
            "Last.fm API": "Artist charts, weekly rankings and recent tracks.",
            "GitHub Pages": "Hosts the frontend.",
        },

        status: "Live",
        summary:
            "What if your listening history could grow into a living forest? Scrobble Garden transforms public Last.fm artist data into glowing plants, each with its own species, growth stage, and listening story.",
        features: [
            "Generate a garden from a public Last.fm username",
            "Explore listening history across four time periods",
            "Inspect artist plants, play counts, growth stages, and botanical descriptions",
            "Review recent scrobbles and generated listening insights",
            "Compare garden changes against saved browser-local history",
            "Switch to a demo garden to explore without entering a username",
        ],
        problem:
            "Most music-stat tools present listening history as charts and lists. I wanted to explore a more visual, cozy way to see how favorite artists grow over time.",
        solution:
            "Scrobble Garden maps public Last.fm artist data to a bioluminescent forest. Artists become plants with species and growth stages, while listening periods and recent tracks help the garden feel alive.",
        metrics: [
            { label: "Listening periods", value: "4" },
            { label: "Data source", value: "Last.fm" },
            { label: "Plant types", value: "5" },
            { label: "Platform", value: "Web" },
        ],
        media: [
            {
                src: "/projects/scrobble-garden/scrobble-garden-preview.png",
                alt: "Scrobble Garden interface with glowing plants and listening statistics",
                caption:
                    "The living garden transforms listening history into a bioluminescent forest.",
            },
        ],
        technicalHighlights: [

            {
                title: "Python Automation & SQLite Sync",
                description:
                    "Connects the React interface to a local FastAPI service for Python-based processing, XP calculations, and SQLite sync-history reporting. The backend currently runs separately from the GitHub Pages frontend.",
            },

            {
                title: "Last.fm API integration",
                description:
                    "Retrieves public artist charts, weekly artist rankings, and recent tracks for the selected listening period.",
            },
            {
                title: "Garden generation",
                description:
                    "Transforms artist listening data into plants with species, growth stages, levels, and biome labels.",
            },
            {
                title: "Garden memory",
                description:
                    "Compares newly generated plants with saved browser-local garden data to surface changes over time.",
            },
            {
                title: "Interactive interface",
                description:
                    "Uses React and TypeScript to manage username searches, time-period selection, plant details, and demo mode.",
            },
        ],
        links: [
            {
                label: "Visit Scrobble Garden",
                href: "https://ellipticbean.github.io/scrobble-garden/",
            },
            {
                label: "View Source",
                href: "https://github.com/ellipticbean/scrobble-garden",
            },
        ],
    },

    {
        slug: "sims-challenge-roller",
        category: "Websites",
        name: "Sims Challenge Roller",
        isNew: true,
        type: "Web App",
        description:
            "A random challenge generator for The Sims 4. Roll a random Sim, a full legacy plan, a build challenge or a classic challenge, keep what you like and reroll the rest.",

        tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        techNotes: {
            "HTML/CSS": "The page and its layout.",
            "JavaScript": "The rolls, the trait rules, locking lines and shareable links.",
            "GitHub Pages": "Hosts the page. There's no backend at all.",
        },

        status: "Live",
        summary:
            "For when you open The Sims and can't decide what to play. One click gives you a Sim, a legacy, a build or a challenge to try, and you can add your own mod content to the mix.",
        features: [
            "Random Sim with traits that never clash, an aspiration, career, star sign and a twist",
            "Legacy plans from 1 to 10 generations, each with its own traits, career and twist",
            "Build challenges with lot type, world, size, budget, style and a rule",
            "Classic challenges like 100 Baby and Rags to Riches with a starting Sim",
            "Keep any line and reroll the rest, or reroll one line at a time",
            "Add your own mod traits, careers, worlds and challenges, saved in the browser",
            "Copy a roll as text or share a link to the exact same roll",
        ],
        problem:
            "Choosing what to play next in The Sims can take longer than playing. Challenge generators I found were either outdated or didn't know about mods.",
        solution:
            "A small page that rolls everything at once, lets you lock the parts you like, and mixes in whatever mod content you type in.",
        metrics: [
            { label: "Roll types", value: "4" },
            { label: "Legacy length", value: "1–10 gens" },
            { label: "Mod support", value: "Yes" },
            { label: "Platform", value: "Web" },
        ],
        media: [
            {
                src: "/projects/sims-challenge-roller/roller-preview.png",
                alt: "Sims Challenge Roller showing a random Sim with traits, aspiration, career, star sign and twist",
                caption: "A random Sim roll, with keep and reroll on every line.",
            },
        ],
        technicalHighlights: [
            {
                title: "No backend",
                description:
                    "One static page on GitHub Pages. Rolls use the browser's crypto random numbers, and shared rolls are packed into the link itself.",
            },
            {
                title: "Conflict-aware traits",
                description:
                    "Trait rolls skip pairs the game won't allow together, like Good and Evil or Neat and Slob.",
            },
            {
                title: "Your own content",
                description:
                    "Custom lists are stored in localStorage and merged into every roll, and can be switched off without deleting them.",
            },
        ],
        links: [
            {
                label: "Roll a challenge",
                href: "https://ellipticbean.github.io/sims-challenge-roller/",
            },
            {
                label: "View Source",
                href: "https://github.com/ellipticbean/sims-challenge-roller",
            },
        ],
    },

    {
        slug: "melo",
        category: "Bots",
        name: "Melo",
        type: "Discord Bot",
        description:
            "A Last.fm companion bot for Discord, currently in development, focused on now-playing commands, listening stats, and server music discovery.",
        tech: ["TypeScript", "Discord.js", "Last.fm API"],
        techNotes: {
            "TypeScript": "The whole bot.",
            "Discord.js": "Slash commands and replies in Discord.",
            "Last.fm API": "Now playing, recent tracks and top artists, albums and tracks.",
        },
        status: "In Development",
        summary:
            "A Gowon-inspired Last.fm Discord bot in development, built to recreate familiar music-stat commands and community features with a maintainable foundation.",
        features: [
            "Last.fm account linking",
            "Now-playing and recent-track commands",
            "Personal top artists, albums, and tracks",
            "Server listening statistics",
            "Who Knows-style artist rankings",
            "Future crowns, charts, and listening-history features",
        ],
        problem:
            "Gowon is a popular Last.fm Discord bot that's expected to shut down. I wanted to build something that could carry on the features people love, from now-playing commands and artist rankings to comparing music with friends, rather than see those tools disappear.",

        solution:
            "Melo is my attempt at a Gowon-style replacement. I'm starting with Last.fm account linking, now-playing commands, and personal music stats, then building toward the shared server rankings and other community features people use most.",

        metrics: [
            {
                label: "Status",
                value: "In Development",
            },
            {
                label: "Platform",
                value: "Discord",
            },
            {
                label: "Music API",
                value: "Last.fm",
            },
            {
                label: "Language",
                value: "TypeScript",
            },
        ],
        technicalHighlights: [
            {
                title: "API-first architecture",
                description:
                    "The first version focuses on Last.fm API requests for user-level commands so useful features can ship without requiring a large indexing service from day one.",
            },
            {
                title: "Slash-command foundation",
                description:
                    "Commands are being designed around Discord's current slash-command system rather than depending on legacy message-command behavior.",
            },
            {
                title: "Expandable persistence",
                description:
                    "The project is structured so account linking and later server-wide listening features can gain persistent storage without forcing every command through a heavy database layer.",
            },
        ],
        challenges: [
            {
                title: "Keeping server-wide statistics maintainable",
                description:
                    "Features such as artist rankings and crowns eventually need more persistent listening data than a simple Last.fm request, so the storage model needs to grow carefully.",
            },
            {
                title: "Rebuilding familiar community features without recreating unnecessary complexity",
                description:
                    "The goal is to preserve the useful social side of Last.fm Discord bots while keeping the codebase and hosting requirements manageable.",
            },
        ],
        lessons: [
            "Start with API-backed features that deliver immediate value before introducing heavier indexing infrastructure.",
            "Design new Discord bots around slash commands and current platform behavior from the beginning.",
            "A smaller architecture is easier to operate, debug, and extend as real usage reveals which features deserve more infrastructure.",
        ],
    },
    {
        slug: "creator-commission-manager",
        category: "Bots",
        name: "Creator Commission Manager",
        type: "Discord Bot",
        description:
            "A complete commission workflow system for creators, including queues, requests, deadlines, payment tracking, private notes, and customer interactions.",
        tech: ["TypeScript", "Discord.js", "PostgreSQL"],
        techNotes: {
            "TypeScript": "The whole bot, including the commission workflow and reminders.",
            "Discord.js": "Commands, buttons, forms, request panels and DMs.",
            "PostgreSQL": "Stores queues, requests, payments, notes, reminders and server settings.",
        },
        status: "Online",
        summary:
            "A Discord bot built to help artists, crafters, and other creators manage commissions directly inside their server.",
        features: [
            "Commission queues with slot limits",
            "Public request panels",
            "Customer request workflow",
            "Deadline tracking and reminders",
            "Price and payment status tracking",
            "Private creator notes",
            "Queue archiving and restoration",
            "Server-level access controls",
        ],
        problem:
            "Creators often manage commissions across Discord messages, notes, spreadsheets, and payment conversations. That makes it easy to lose track of request status, deadlines, customer responses, and available commission slots.",

        solution:
            "Creator Commission Manager brings the full commission workflow into Discord. Creators can create queues, collect structured requests, manage each commission through a defined workflow, track deadlines and payment status, keep private notes, and communicate progress without needing a separate management platform.",

        metrics: [
            {
                label: "Slash subcommands",
                value: "18",
            },
            {
                label: "Workflow states",
                value: "8",
            },
            {
                label: "Access modes",
                value: "3",
            },
            {
                label: "Database",
                value: "PostgreSQL",
            },
        ],
        media: [
            {
                src: "/projects/creator-commission-manager/panel.png",
                alt: "Creator Commission Manager public commission panel in Discord",
                caption:
                    "A public commission panel where customers can see availability and submit a new commission request.",
            },
            {
                src: "/projects/creator-commission-manager/request-management.png",
                alt: "Creator Commission Manager request management controls in Discord",
                caption:
                    "A submitted commission request with creator controls for accepting, rejecting, and progressing the workflow.",
            },
            {
                src: "/projects/creator-commission-manager/management-tools.png",
                alt: "Creator Commission Manager deadline payment and notes tools",
                caption:
                    "Creator management tools showing deadline tracking, commission price, payment status, and private notes.",
            },
            {
                src: "/projects/creator-commission-manager/dashboard.png",
                alt: "Creator Commission Manager dashboard in Discord",
                caption:
                    "The commission dashboard provides a quick overview of queues, capacity, active work, payments, deadlines, and priority requests.",
            },
            {
                src: "/projects/creator-commission-manager/completed-workflow.png",
                alt: "Creator Commission Manager delivered commission request",
                caption:
                    "A commission at the delivered stage with its deadline, final price, paid-in-full status, and saved creator notes.",
            },
            {
                src: "/projects/creator-commission-manager/access-controls.png",
                alt: "Creator Commission Manager server access settings",
                caption:
                    "Server-level access controls determine who can use commission management tools.",
            },
        ],
        technicalHighlights: [
            {
                title: "Persistent PostgreSQL architecture",
                description:
                    "Queues, commission requests, creator settings, reminders, public panels, payment state, notes, and server access settings are stored persistently instead of relying on in-memory Discord state.",
            },
            {
                title: "State-driven commission workflow",
                description:
                    "Requests move through defined states including submitted, accepted, in progress, waiting on customer, ready, delivered, completed, and cancelled. Creator and customer actions are restricted based on the current state.",
            },
            {
                title: "Role-aware server access",
                description:
                    "Server owners can allow commission-management commands for everyone, restrict them to the server owner, or grant access to a selected Discord role while keeping customer interactions available.",
            },
            {
                title: "Automated deadline reminders",
                description:
                    "A background reminder system checks commission deadlines, respects creator timezone settings, prevents duplicate reminders, and sends creator notifications at useful deadline intervals.",
            },
            {
                title: "Live deployment health endpoint",
                description:
                    "The Railway deployment exposes a lightweight health endpoint that reports whether the Discord client is ready. My portfolio uses it to display the bot's real deployment status.",
            },
        ],

        challenges: [
            {
                title: "Separating creator and customer permissions",
                description:
                    "Management restrictions needed to protect creator tools without blocking customers from submitting requests, cancelling eligible requests, or confirming completed deliveries.",
            },
            {
                title: "Keeping workflow state consistent",
                description:
                    "Buttons, modals, DMs, reminders, payment data, and queue availability all depend on request state, so transitions had to be validated carefully to prevent contradictory actions.",
            },
            {
                title: "Handling deleted or inaccessible Discord resources",
                description:
                    "Public commission panels can be deleted or lose permissions outside the bot. The panel refresh system distinguishes permanently missing resources from temporary permission problems and cleans up stale database records safely.",
            },
        ],

        lessons: [
            "Designing the database around ownership and lifecycle rules made later permission and cleanup features much easier to add.",
            "Discord permissions need to be treated as part of the application architecture rather than something added after the core features are finished.",
            "State-based workflows are easier to maintain when every action explicitly defines which statuses it accepts and which status it creates.",
            "Operational features such as health checks, cleanup behavior, logging, and deployment safety matter just as much as the visible commands once a bot becomes public.",
        ],
        links: [
            {
                label: "View Guide",
                href: "https://ellipticbean.github.io/raven-portfolio/creator-commission-manager/",
            },
            {
                label: "Add Bot",
                href: "https://discord.com/oauth2/authorize?client_id=1553533744936259654",
            },
        ],
    },
    {
        slug: "tf2-random-map-picker",
        category: "Bots",
        name: "TF2 Random Map Picker",
        type: "Discord Bot",
        description:
            "A Team Fortress 2 map discovery bot with game-mode filters, seasonal maps, server history, statistics, and map information.",
        tech: ["TypeScript", "Discord.js", "Steam"],
        techNotes: {
            "TypeScript": "The whole bot and its map list.",
            "Discord.js": "Slash commands, autocomplete and the reroll buttons.",
            "Steam": "Built around Team Fortress 2's maps, game modes and seasonal map pools.",
        },
        status: "Online",
        summary:
            "A Discord bot designed to make choosing a Team Fortress 2 map faster and more fun.",
        features: [
            "Random TF2 map selection",
            "Game-mode filtering",
            "Seasonal map filtering",
            "Beta-map controls",
            "Map information lookup",
            "Game-mode statistics",
            "Recent map history",
            "Interactive reroll controls",
        ],
        problem:
            "Choosing a Team Fortress 2 map can turn into its own argument, especially when players want a specific game mode, seasonal pool, or something different from what was just played.",

        solution:
            "TF2 Random Map Picker turns map selection into a quick Discord command. Players can filter by game mode, season, and beta status, reroll results, request another map from the same mode, inspect map details, and view map-pool statistics without leaving Discord.",

        metrics: [
            {
                label: "Top-level commands",
                value: "7",
            },
            {
                label: "Map filters",
                value: "3",
            },
            {
                label: "Platform",
                value: "Discord",
            },
            {
                label: "Deployment",
                value: "Railway",
            },
        ],
        media: [
            {
                src: "/projects/tf2-random-map-picker/map-result.png",
                alt: "TF2 Random Map Picker random map result in Discord",
                caption:
                    "A standard map roll showing the selected map, active filters, matching map pool, and interactive reroll controls.",
            },
            {
                src: "/projects/tf2-random-map-picker/filtered-map.png",
                alt: "TF2 Random Map Picker filtered Smissmas Payload result",
                caption:
                    "A filtered map roll using Payload, Smissmas, and beta-map settings to narrow the available map pool.",
            },
            {
                src: "/projects/tf2-random-map-picker/interactive-picker.png",
                alt: "TF2 Random Map Picker mention-based interactive picker",
                caption:
                    "Mentioning the bot opens a no-slash interactive picker with quick-roll and filter-selection options.",
            },
            {
                src: "/projects/tf2-random-map-picker/map-info.png",
                alt: "TF2 Random Map Picker map information lookup for Dustbowl",
                caption:
                    "The map information command shows a map's game mode, internal map code, season, and beta status.",
            },
            {
                src: "/projects/tf2-random-map-picker/stats.png",
                alt: "TF2 Random Map Picker database statistics",
                caption:
                    "Database statistics summarize standard maps, beta maps, supported game modes, and seasonal map counts.",
            },
        ],
        technicalHighlights: [
            {
                title: "Structured TF2 map dataset",
                description:
                    "Maps are organized with game mode, season, and beta metadata so command filters can build valid map pools dynamically instead of relying on separate hard-coded command lists.",
            },
            {
                title: "Interactive reroll controls",
                description:
                    "After a map is selected, Discord buttons let users reroll with the same filters, pick another map from the same mode, or clear filters and return to the standard map pool.",
            },
            {
                title: "Slash-command autocomplete",
                description:
                    "Commands such as map information lookup use Discord autocomplete so users can discover valid map names without memorizing the dataset.",
            },
            {
                title: "Server-local recent history",
                description:
                    "The bot keeps a short recent-map history per server to help groups see what was picked recently while keeping the feature lightweight.",
            },
            {
                title: "Live deployment health endpoint",
                description:
                    "The Railway service exposes a lightweight readiness endpoint that my portfolio checks to display the bot's actual live deployment status.",
            },
        ],

        challenges: [
            {
                title: "Keeping map metadata consistent",
                description:
                    "A single map can belong to a special seasonal pool, beta pool, or uncommon game mode, so the dataset and filtering rules need to stay synchronized as supported maps change.",
            },
            {
                title: "Preserving filters across button actions",
                description:
                    "Reroll and same-mode buttons need to remember the original selection context so users get another valid result rather than unexpectedly resetting the search.",
            },
            {
                title: "Balancing useful state with simplicity",
                description:
                    "Recent-map history is useful, but the bot is intentionally lightweight, so that history is kept in memory rather than introducing persistent storage solely for a minor feature.",
            },
        ],

        lessons: [
            "Good data modeling can simplify a large number of user-facing filters and commands.",
            "Interactive Discord components are more useful when they preserve the context of the command that created them.",
            "Autocomplete makes commands with large valid input sets much easier to use.",
            "Not every feature needs persistent storage; the storage strategy should match how important the data is.",
        ],
        links: [
            {
                label: "View Guide",
                href: "https://ellipticbean.github.io/raven-portfolio/tf2-map-picker-guide.html",
            },
            {
                label: "Add Bot",
                href: "https://discord.com/oauth2/authorize?client_id=1553074819346595840&permissions=84992&integration_type=0&scope=bot+applications.commands",
            },
        ],
    },
    {
        slug: "game-night-roulette",
        category: "Websites",
        name: "Game Night Roulette",
        type: "Web App",
        description:
            "A Steam-connected game picker that helps players decide what to play using personal libraries, filters, favorites, playtime data, and live Steam activity.",
        tech: [
            "JavaScript",
            "Cloudflare Workers",
            "Steam API",
        ],
        techNotes: {
            "JavaScript": "The picker, filters, favorites and saved preferences.",
            "Cloudflare Workers": "The backend for Steam sign-in, sessions and library requests.",
            "Steam API": "Imports owned games, playtime and live player counts.",
        },
        status: "Live",
        summary:
            "A web app that turns a Steam library into a personalized game picker, combining random selection with group-size and mood filters, Steam playtime, live player counts, favorites, and recent-pick history.",
        features: [
            "Steam sign-in and library import",
            "Custom personal game library",
            "Mood and genre filtering",
            "Group-size filtering",
            "Steam playtime display",
            "Live Steam player counts",
            "Favorites",
            "Recent pick history",
            "Dark and light themes",
            "Randomized game selection",
        ],
        problem:
            "Game libraries get large enough that choosing what to play can become its own problem, especially when a group needs something that fits a specific player count, mood, or amount of available time.",

        solution:
            "Game Night Roulette turns a personal game library into a filtered recommendation tool. It can import owned Steam games, combine them with custom entries, filter by mood and group size, and enrich results with Steam playtime and live player-count data.",

        metrics: [
            {
                label: "Platform",
                value: "Web",
            },
            {
                label: "Steam integration",
                value: "Live",
            },
            {
                label: "Filters",
                value: "Mood + Group Size",
            },
            {
                label: "Deployment",
                value: "Cloudflare",
            },
        ],
        media: [
            {
                src: "/projects/game-night-roulette/home.png",
                alt: "Game Night Roulette main interface",
                caption:
                    "The main picker combines a connected Steam library with game-pool, group-size, and mood filters.",
            },
            {
                src: "/projects/game-night-roulette/game-list.png",
                alt: "Game Night Roulette personal game library",
                caption:
                    "Imported games can be managed individually with playtime, mood, player-count, and platform metadata.",
            },
            {
                src: "/projects/game-night-roulette/result.png",
                alt: "Game Night Roulette selected game result",
                caption:
                    "A completed recommendation showing the selected game, genre, compatible group sizes, Steam playtime, live Steam activity, and favorite controls.",
            },
        ],
        technicalHighlights: [
            {
                title: "Steam authentication and library import",
                description:
                    "The app connects to Steam so users can sign in and import their owned game library instead of manually recreating it.",
            },
            {
                title: "Cloudflare Worker backend",
                description:
                    "Steam authentication, session handling, library requests, and live player-count lookups are handled through Cloudflare Workers rather than exposing Steam API logic directly in the browser.",
            },
            {
                title: "Metadata-driven filtering",
                description:
                    "Games carry mood, genre, and supported player-count metadata so the picker can build a valid pool before randomly selecting a result.",
            },
            {
                title: "Steam-enriched recommendations",
                description:
                    "When a selected game is linked to Steam, the result can include the user's recorded playtime and the game's current live Steam player count.",
            },
            {
                title: "Persistent browser preferences",
                description:
                    "Custom games, favorites, and other user-facing state are stored locally so the picker remains useful between visits without requiring a separate account system.",
            },
        ],
        challenges: [
            {
                title: "Moving from a local picker to Steam integration",
                description:
                    "The project started as a simple browser-based game picker, but connecting real Steam accounts introduced authentication, session handling, API requests, imported library data, and backend routing.",
            },
            {
                title: "Matching imported games to useful metadata",
                description:
                    "Steam provides ownership and playtime data, but the picker also needs mood and group-size information. Imported titles therefore have to work alongside the app's own metadata so filters remain useful.",
            },
            {
                title: "Protecting Steam-related backend logic",
                description:
                    "Steam authentication and API operations could not safely live entirely in client-side JavaScript, so those requests were moved behind Cloudflare Worker routes while keeping the frontend experience seamless.",
            },
        ],
        lessons: [
            "A simple project can grow into a much stronger portfolio piece when new features solve real limitations instead of being added only for complexity.",
            "Third-party integrations are easier to maintain when authentication, API access, and client-side presentation are kept clearly separated.",
            "Imported data is most useful when it is combined with application-specific metadata instead of being treated as complete on its own.",
            "Local persistence can be the right choice for personal preferences and lightweight state when a full user-account database would add unnecessary complexity.",
        ],
        links: [
            {
                label: "Open App",
                href: "https://game-night-roulette.ellipticbean.workers.dev/",
            },
        ],
    },
];