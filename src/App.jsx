import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { BRANCH, SITE_LABEL } from "./branch.js";
import { fireInteraction, firePageTags } from "./fire.js";
import { loadPages, pageByPath } from "./pages.js";

const actions = [
  ["cta_click", "Call to action"],
  ["detail_click", "Open detail"],
  ["share_click", "Share"],
  ["save_click", "Save"],
];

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

function Shell({ pages, children }) {
  const { pathname } = useLocation();
  const page = pageByPath(pages, pathname);

  useEffect(() => {
    document.title = `${page.title} · ${SITE_LABEL} · ${BRANCH}`;
    firePageTags(page);
  }, [page]);

  return (
    <div className="app">
      <header className="top">
        <Link to="/" className="brand">
          {SITE_LABEL}
        </Link>
        <span className="pill">{BRANCH}</span>
        <time className="muted" dateTime={__DEPLOYED_AT__}>
          Last deployment {deployedAtLabel()}
        </time>
        <nav>
          {pages.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.title}
            </Link>
          ))}
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

function Page({ pages }) {
  const { pathname } = useLocation();
  const page = pageByPath(pages, pathname);
  if (!page) return null;
  return (
    <article>
      <p className="kicker">{BRANCH === "main" ? "Main build" : "Stage build"}</p>
      <h1>{page.title}</h1>
      <p className="lead">{page.summary}</p>
      <p>
        {page.tags.length} tags. No LinkedIn tag. Branch tags:{" "}
        {page.tags
          .slice(0, 4)
          .map(([name]) => name)
          .join(", ")}
        .
      </p>
      <div className="interactions">
        {actions.map(([action, label]) => (
          <button key={action} type="button" onClick={() => fireInteraction(page, action)}>
            {label}
          </button>
        ))}
      </div>
      <ul className="tags">
        {page.tags.map(([name]) => (
          <li key={name}>
            <code>{name}</code>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function App() {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    loadPages().then(setPages);
  }, []);

  if (!pages.length) return <p className="app">Loading pages.</p>;

  return (
    <Shell pages={pages}>
      <Routes>
        {pages.map((page) => (
          <Route key={page.path} path={page.path} element={<Page pages={pages} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
