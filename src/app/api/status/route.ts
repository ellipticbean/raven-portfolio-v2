
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ProjectStatus = {
    slug: string;
    status: "online" | "offline" | "degraded" | "live" | "unknown";
    label: string;
    checkedAt: string;
};

// Bots hosted on Railway: if they don't answer, they're paused rather than broken.
async function checkHealthProject(
    slug: string,
    url: string,
    checkedAt: string
): Promise<ProjectStatus> {
    try {
        const response = await fetch(url, {
            cache: "no-store",
            signal: AbortSignal.timeout(5000),
        });

        if (response.status === 503) {
            return {
                slug,
                status: "degraded",
                label: "Starting",
                checkedAt,
            };
        }

        if (!response.ok) {
            return {
                slug,
                status: "unknown",
                label: "Paused",
                checkedAt,
            };
        }

        const health = (await response.json()) as { status?: string };

        if (health.status === "ok") {
            return {
                slug,
                status: "online",
                label: "Online",
                checkedAt,
            };
        }

        return {
            slug,
            status: "unknown",
            label: "Unknown",
            checkedAt,
        };
    } catch {
        return {
            slug,
            status: "unknown",
            label: "Paused",
            checkedAt,
        };
    }
}

async function checkLiveProject(
    slug: string,
    url: string,
    liveLabel: string,
    checkedAt: string,
    alsoLive: number[] = []
): Promise<ProjectStatus> {
    try {
        const response = await fetch(url, {
            cache: "no-store",
            signal: AbortSignal.timeout(5000),
        });
        const isLive = response.ok || alsoLive.includes(response.status);

        return {
            slug,
            status: isLive ? "live" : "offline",
            label: isLive ? liveLabel : "Offline",
            checkedAt,
        };
    } catch {
        return {
            slug,
            status: "offline",
            label: "Offline",
            checkedAt,
        };
    }
}

// For downloadable apps: is there a published release on GitHub?
// github.com/OWNER/REPO/releases/latest redirects to /releases/tag/vX.Y.Z when one exists.
async function checkGitHubRelease(
    slug: string,
    repo: string,
    checkedAt: string
): Promise<ProjectStatus> {
    try {
        const response = await fetch(`https://github.com/${repo}/releases/latest`, {
            redirect: "manual",
            cache: "no-store",
            headers: { "User-Agent": "raven-portfolio-status" },
            signal: AbortSignal.timeout(5000),
        });
        const location = response.headers.get("location") ?? "";
        const tag = location.match(/\/releases\/tag\/([^/?#]+)/)?.[1];

        if (tag) {
            return {
                slug,
                status: "live",
                label: `Released ${decodeURIComponent(tag)}`,
                checkedAt,
            };
        }

        return {
            slug,
            status: response.ok ? "live" : "unknown",
            label: response.ok ? "Released" : "No release yet",
            checkedAt,
        };
    } catch {
        return { slug, status: "unknown", label: "Unknown", checkedAt };
    }
}

// PreMiD activities live in PreMiD/Activities. Until the pull request is merged the
// activity's metadata.json isn't on their main branch, so it's still in review.
async function checkPreMiDActivity(
    slug: string,
    folder: string,
    checkedAt: string
): Promise<ProjectStatus> {
    try {
        const response = await fetch(
            `https://raw.githubusercontent.com/PreMiD/Activities/main/websites/${folder}/metadata.json`,
            {
                cache: "no-store",
                headers: { "User-Agent": "raven-portfolio-status" },
                signal: AbortSignal.timeout(5000),
            }
        );

        if (response.ok) {
            const metadata = (await response.json()) as { version?: string };
            return {
                slug,
                status: "live",
                label: metadata.version ? `Released v${metadata.version}` : "Released",
                checkedAt,
            };
        }

        if (response.status === 404) {
            return { slug, status: "degraded", label: "In review", checkedAt };
        }

        return { slug, status: "unknown", label: "Unknown", checkedAt };
    } catch {
        return { slug, status: "unknown", label: "Unknown", checkedAt };
    }
}

export async function GET() {
    const checkedAt = new Date().toISOString();

    const [
        commissionStatus,
        tf2Status,
        gameNightStatus,
        scrobbleStatus,
        gardenStatus,
        toolkitStatus,
        rollerStatus,
        discobeeStatus,
        hivecheckStatus,
        guestbookStatus,
        premidStatus,
    ] = await Promise.all([
        checkHealthProject(
            "creator-commission-manager",
            "https://creator-commission-manager-production.up.railway.app/health",
            checkedAt
        ),
        checkHealthProject(
            "tf2-random-map-picker",
            "https://tf2-map-picker-production.up.railway.app/health",
            checkedAt
        ),
        checkLiveProject(
            "game-night-roulette",
            "https://game-night-roulette.ellipticbean.workers.dev/health",
            "Live",
            checkedAt
        ),
        checkLiveProject(
            "scrobble-city",
            "https://ellipticbean.github.io/scrobble-city/",
            "Live Beta",
            checkedAt
        ),
        checkLiveProject(
            "scrobble-garden",
            "https://ellipticbean.github.io/scrobble-garden/",
            "Live",
            checkedAt
        ),
        checkGitHubRelease(
            "s4-mod-toolkit",
            "ellipticbean/S4ModToolkit",
            checkedAt
        ),
        checkLiveProject(
            "sims-challenge-roller",
            "https://ellipticbean.github.io/sims-challenge-roller/",
            "Live",
            checkedAt
        ),
        checkGitHubRelease(
            "discobee",
            "ellipticbean/DiscoBee",
            checkedAt
        ),
        checkGitHubRelease(
            "hivecheck",
            "ellipticbean/HiveCheck",
            checkedAt
        ),
        // InfinityFree answers non-browser visitors with a bot check (sometimes a 403),
        // which still means the site is up.
        checkLiveProject(
            "guestbook",
            "https://ellipticbean.page.gd/",
            "Live",
            checkedAt,
            [403]
        ),
        checkPreMiDActivity(
            "popcornfilmz-premid",
            "P/PopcornFilmz",
            checkedAt
        ),
    ]);

    const statuses: ProjectStatus[] = [
        premidStatus,
        guestbookStatus,
        hivecheckStatus,
        discobeeStatus,
        toolkitStatus,
        rollerStatus,
        scrobbleStatus,
        gardenStatus,
        { slug: "melo", status: "unknown", label: "In Development", checkedAt },
        commissionStatus,
        tf2Status,
        gameNightStatus,
    ];

    return NextResponse.json({
        checkedAt,
        projects: statuses,
    });
}
