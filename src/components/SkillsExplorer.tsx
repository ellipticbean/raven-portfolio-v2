"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import {
  FALLBACK_COLORS,
  TOOL_GROUPS,
  TOOLS,
  toolName,
  type ToolGroup,
} from "@/data/tools";

type Project = (typeof projects)[number];

type ToolUse = { project: Project; note: string; others: string[] };

type Tool = {
  name: string;
  group: ToolGroup;
  color: string;
  uses: ToolUse[];
};

// Every tool from every project's `tech` list, grouped like a GitHub
// language card: one bar per group, each slice sized by how many projects use it.
function buildTools() {
  const byName = new Map<string, Tool>();
  let fallback = 0;

  for (const project of projects) {
    const names = Array.from(new Set(project.tech.map(toolName)));

    for (const name of names) {
      let tool = byName.get(name);
      if (!tool) {
        const info = TOOLS[name];
        tool = {
          name,
          group: info?.group ?? "Other tools",
          color: info?.color ?? FALLBACK_COLORS[fallback++ % FALLBACK_COLORS.length],
          uses: [],
        };
        byName.set(name, tool);
      }

      const original = project.tech.find((tech) => toolName(tech) === name) ?? name;
      tool.uses.push({
        project,
        note:
          project.techNotes?.[name] ??
          project.techNotes?.[original] ??
          project.description,
        others: names.filter((other) => other !== name),
      });
    }
  }

  const tools = Array.from(byName.values());
  const groups = TOOL_GROUPS.map((group) => ({
    group,
    tools: tools
      .filter((tool) => tool.group === group)
      .sort(
        (a, b) =>
          b.uses.length - a.uses.length ||
          a.name.localeCompare(b.name, undefined, { sensitivity: "base" })
      ),
  })).filter((entry) => entry.tools.length > 0);

  return { byName, groups, total: tools.length };
}

const plural = (n: number, word: string) => `${n} ${n === 1 ? word : `${word}s`}`;

// The project list is static, so the chart data is worked out once.
const { byName, groups, total } = buildTools();

export default function SkillsExplorer() {
  const [selected, setSelected] = useState(groups[0]?.tools[0]?.name ?? "");
  const detailRef = useRef<HTMLDivElement>(null);

  const tool = byName.get(selected);

  const select = (name: string, fromChart: boolean) => {
    setSelected(name);

    // On narrow screens the details sit under the chart, so bring them into view.
    const detail = detailRef.current;
    if (!fromChart || !detail || window.matchMedia("(min-width: 1024px)").matches) return;
    if (detail.getBoundingClientRect().top > window.innerHeight * 0.7) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section
      id="skills"
      className="page-container border-t border-[var(--border)] py-28"
    >
      <div className="mb-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mono text-xs uppercase tracking-[0.2em] text-accent">
            Skills Explorer
          </p>

          <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            Tools I actually use.
          </h2>
        </div>

        <p className="max-w-xl text-base leading-8 text-[var(--text-secondary)]">
          Instead of arbitrary skill ratings, here&apos;s what my projects are
          actually built with. Each slice is sized by how many projects use
          that tool. Pick one to see where I used it and what for.
        </p>
      </div>

      <div className="glass-panel tools-window rounded-[var(--radius-lg)]">
        <div className="tools-titlebar mono">
          <span>Raven / tools</span>
          <span className="tools-titlebar-note">
            {plural(total, "tool")} in {plural(projects.length, "project")}
          </span>
        </div>

        <div className="tools-layout">
          <div className="tools-chart">
            {groups.map(({ group, tools }) => (
              <div key={group} className="tools-group">
                <h3 className="tools-group-name">{group}</h3>

                <div className="tools-bar" aria-hidden="true">
                  {tools.map((item) => (
                    <span
                      key={item.name}
                      className={`tools-segment${item.name === selected ? " is-selected" : ""}`}
                      style={{ flexGrow: item.uses.length, background: item.color }}
                      title={`${item.name}: ${plural(item.uses.length, "project")}`}
                      onClick={() => select(item.name, true)}
                    />
                  ))}
                </div>

                <ul className="tools-legend">
                  {tools.map((item) => (
                    <li key={item.name}>
                      <button
                        type="button"
                        aria-pressed={item.name === selected}
                        aria-label={`${item.name}, ${plural(item.uses.length, "project")}`}
                        onClick={() => select(item.name, true)}
                      >
                        <i className="tools-swatch" style={{ background: item.color }} />
                        <span>{item.name}</span>
                        <span className="tools-count">{item.uses.length}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div ref={detailRef} className="tools-detail" aria-live="polite">
            {tool && (
              <>
                <div className="tools-detail-head">
                  <i className="tools-swatch tools-swatch-lg" style={{ background: tool.color }} />
                  <div>
                    <h3 className="tools-detail-name">{tool.name}</h3>
                    <p className="tools-detail-meta">
                      Used in {plural(tool.uses.length, "project")}
                    </p>
                  </div>
                </div>

                <ul className="tools-projects">
                  {tool.uses.map(({ project, note, others }) => (
                    <li key={project.slug} className="tools-project">
                      <Link href={`/projects/${project.slug}`} className="tools-project-link group">
                        <span className="tools-project-top">
                          <span className="tools-project-name">{project.name}</span>
                          <span className="tools-project-type">{project.type}</span>
                        </span>
                        <span className="tools-project-note">{note}</span>
                        <span className="tools-project-arrow" aria-hidden="true">→</span>
                      </Link>

                      {others.length > 0 && (
                        <div className="tools-also">
                          <span className="tools-also-label">With</span>
                          {others.map((name) => {
                            const other = byName.get(name);
                            return (
                              <button key={name} type="button" onClick={() => select(name, false)}>
                                <i className="tools-swatch" style={{ background: other?.color }} />
                                {name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
