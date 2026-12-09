import { useEffect } from "react";
import { BRANCH, GTM_ID, SITE_LABEL } from "./branch";
import { fireTags } from "./fire";
import { tags } from "./pages";

function deployedAtLabel() {
  const when = new Date(__DEPLOYED_AT__).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${when} IST`;
}

export default function App() {
  useEffect(() => {
    document.title = `${SITE_LABEL} · ${BRANCH}`;
    fireTags();
  }, []);

  return (
    <div className="app">
      <header className="top">
        <span className="brand">{SITE_LABEL}</span>
        <span className="pill">{BRANCH}</span>
        <span className="muted">{GTM_ID}</span>
        <time className="muted" dateTime={__DEPLOYED_AT__}>
          Last deployment {deployedAtLabel()}
        </time>
      </header>
      <main>
        <p className="kicker">Single page</p>
        <h1>AI Skills</h1>
        <p className="lead">Five tags load with this page. No scroll and no forms.</p>
        <ul>
          {tags.map(([name]) => (
            <li key={name}>
              <code>{name}</code>
            </li>
          ))}
        </ul>
        <p>
          <a href="/robots.txt">robots.txt</a>
          {" · "}
          <a href="/sitemap.xml">sitemap.xml</a>
        </p>
      </main>
    </div>
  );
}
