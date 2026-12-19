import Link from "next/link";
import { activity } from "@/data/activity";

function typeLabel(type: string) {
  if (type === "release") return "Release";
  if (type === "project") return "Project";
  return "Update";
}

export default function ActivityTimeline() {
  return (
    <section id="activity" className="page-container section-block">
      <div className="section-head">
        <h2>Changelog</h2>
        <p>What I&apos;ve been up to, newest first.</p>
      </div>

      <div className="win">
        <div className="win-titlebar mono">
          <span>changelog.txt</span>
          <span className="win-controls" aria-hidden="true">_□×</span>
        </div>

        <ol className="changelog-list">
          {activity.map((item) => (
            <li key={`${item.date}-${item.title}`} className="changelog-item">
              <time className="changelog-date mono" dateTime={item.date}>
                {item.date}
              </time>
              <span className="changelog-tag mono">[{typeLabel(item.type).toLowerCase()}]</span>
              <span className="changelog-title-wrap">
                {item.href ? (
                  <Link className="changelog-title" href={item.href}>
                    {item.title}
                  </Link>
                ) : (
                  <span className="changelog-title">{item.title}</span>
                )}
                {item.version && <span className="changelog-version mono">{item.version}</span>}
              </span>
              <p className="changelog-desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
