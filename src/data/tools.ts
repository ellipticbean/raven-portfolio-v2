// How the "Tools I actually use" chart groups and colors each tool.
// Tool names come from each project's `tech` list. A tool that isn't listed
// here still shows up, under "Other tools", with a color from FALLBACK_COLORS.

export type ToolGroup =
    | "Languages"
    | "Frameworks & libraries"
    | "Services & data"
    | "Hosting & automation"
    | "Other tools";

export const TOOL_GROUPS: ToolGroup[] = [
    "Languages",
    "Frameworks & libraries",
    "Services & data",
    "Hosting & automation",
    "Other tools",
];

// Names that should count as one tool on the chart.
export const TOOL_ALIASES: Record<string, string> = {
    HTML: "HTML/CSS",
    CSS: "HTML/CSS",
};

// Languages use GitHub's language colors so the chart reads like a GitHub
// stats card; a few are lifted a little so they show on the dark panels.
export const TOOLS: Record<string, { group: ToolGroup; color: string }> = {
    TypeScript: { group: "Languages", color: "#3178c6" },
    JavaScript: { group: "Languages", color: "#f1e05a" },
    "HTML/CSS": { group: "Languages", color: "#e34c26" },
    Python: { group: "Languages", color: "#3572a5" },
    "C#": { group: "Languages", color: "#178600" },
    Ruby: { group: "Languages", color: "#9b2335" },
    PHP: { group: "Languages", color: "#7a86c2" },

    "Discord.js": { group: "Frameworks & libraries", color: "#5865f2" },
    React: { group: "Frameworks & libraries", color: "#61dafb" },
    Vite: { group: "Frameworks & libraries", color: "#bd34fe" },
    FastAPI: { group: "Frameworks & libraries", color: "#05998b" },
    ".NET Framework": { group: "Frameworks & libraries", color: "#6d4ce0" },
    WinForms: { group: "Frameworks & libraries", color: "#8fa3b8" },
    PreMiD: { group: "Frameworks & libraries", color: "#c77dff" },

    "Last.fm API": { group: "Services & data", color: "#d51007" },
    "Discord RPC": { group: "Services & data", color: "#8891f2" },
    PostgreSQL: { group: "Services & data", color: "#4a7fb5" },
    SQLite: { group: "Services & data", color: "#4fb3a9" },
    Steam: { group: "Services & data", color: "#c7d5e0" },
    "Steam API": { group: "Services & data", color: "#66c0f4" },

    "GitHub Actions": { group: "Hosting & automation", color: "#2088ff" },
    "GitHub Pages": { group: "Hosting & automation", color: "#a371f7" },
    "Cloudflare Workers": { group: "Hosting & automation", color: "#f38020" },
    InfinityFree: { group: "Hosting & automation", color: "#2fb5a0" },
};

export const FALLBACK_COLORS = ["#f2a054", "#a5d88e", "#69d7e8", "#e9bd79", "#c792ea", "#f27676"];

export function toolName(tech: string): string {
    return TOOL_ALIASES[tech] ?? tech;
}
