import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { BRANCH, ENV, GTM_ID, SITE_LABEL } from "./branch";
import { fireEvent, fireHeartbeat, firePage, fireScroll, pushLayer, readConsent } from "./fire";
import { pageByPath, pages } from "./pages";

const skillPages = pages.filter((page) => page.path.startsWith("/skills/"));

function Shell({ children }) {
  const { pathname } = useLocation();
  const page = pageByPath(pathname);

  useEffect(() => {
    document.title = `${page.title} · ${SITE_LABEL} · ${BRANCH}`;
    firePage(page);
    const again = () => firePage(page);
    window.addEventListener("ais-consent-saved", again);
    return () => window.removeEventListener("ais-consent-saved", again);
  }, [page]);

  useEffect(() => {
    const seen = new Set();
    function onScroll() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const depth = height <= 0 ? 100 : Math.round((window.scrollY / height) * 100);
      ENV.scrollMarks.forEach((mark) => {
        if (depth >= mark && !seen.has(mark)) {
          seen.add(mark);
          fireScroll(mark);
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let tick = 0;
    fireHeartbeat(tick);
    const id = window.setInterval(() => {
      tick += 1;
      fireHeartbeat(tick);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={`app branch-${BRANCH}`}>
      <p className="env-banner">{ENV.banner}</p>
      <header className="top">
        <Link to="/" className="brand">
          {SITE_LABEL}
        </Link>
        <span className="pill">{BRANCH}</span>
        <span className="muted">{GTM_ID}</span>
        <nav>
          <Link to="/catalog">Catalog</Link>
          <Link to="/paths">Paths</Link>
          <Link to="/labs">Labs</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/playground">Playground</Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <p>
          Test site · branch <strong>{BRANCH}</strong> · {pages.length} pages · tags fire on each
          view.
        </p>
        <p className="links">
          {pages.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.title}
            </Link>
          ))}
        </p>
      </footer>
      <p>
        <button type="button" className="ghost" onClick={() => window.dispatchEvent(new Event("ais-consent-open"))}>
          Cookie settings
        </button>
      </p>
      <CookieNotice />
    </div>
  );
}

function CookieNotice() {
  const [open, setOpen] = useState(() => !readConsent());
  const [prefs, setPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const openPanel = () => setOpen(true);
    window.addEventListener("ais-consent-open", openPanel);
    return () => window.removeEventListener("ais-consent-open", openPanel);
  }, []);

  function save(next) {
    const consent = { necessary: true, analytics: next.analytics, marketing: next.marketing };
    document.cookie = `${ENV.cookieName}=${encodeURIComponent(JSON.stringify(consent))}; path=/; max-age=15552000; samesite=lax`;
    pushLayer({ event: "cookie_consent", branch: BRANCH, cookie_name: ENV.cookieName, ...consent });
    window.dispatchEvent(new Event("ais-consent-saved"));
    setOpen(false);
    setPrefs(false);
  }

  if (!open) return null;

  return (
    <div className="cookie" role="dialog" aria-label="Cookie compliance">
      <p>
        <strong>{BRANCH} cookie compliance.</strong> {ENV.cookieCopy}
      </p>
      {prefs ? (
        <div className="prefs">
          <label><input type="checkbox" checked disabled /> Necessary, always on</label>
          <label><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /> Analytics, scroll and heartbeat</label>
          <label><input type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} /> Marketing, page vendor tags</label>
        </div>
      ) : null}
      <button type="button" onClick={() => save({ analytics: true, marketing: true })}>{ENV.acceptLabel}</button>
      <button type="button" className="ghost" onClick={() => save({ analytics: false, marketing: false })}>{ENV.declineLabel}</button>
      {prefs ? (
        <button type="button" className="ghost" onClick={() => save({ analytics, marketing })}>{ENV.saveLabel}</button>
      ) : (
        <button type="button" className="ghost" onClick={() => setPrefs(true)}>Manage choices</button>
      )}
    </div>
  );
}

function Article({ page, extra }) {
  return (
    <article>
      <p className="kicker">{page.kicker}</p>
      <h1>{page.title}</h1>
      <p className="lead">{page.summary}</p>
      <p className="tagline">
        Tag <code>{page.tag}</code> · vendor <code>{page.vendor[0]}</code>
      </p>
      {extra}
    </article>
  );
}

function Home() {
  const page = pageByPath("/");
  return (
    <Article
      page={page}
      extra={
        <>
          <section className="env-card" aria-label="Environment">
            <p className="kicker">Dashboard</p>
            <p className="env-name">{BRANCH}</p>
            <p>
              This build is <strong>{BRANCH}</strong>. Container <code>{GTM_ID}</code>.
              Data layer <code>{ENV.dataLayerName}</code>. Cookie <code>{ENV.cookieName}</code>.
              Scroll tag <code>{ENV.scrollEvent}</code> via <code>{ENV.scrollVendor}</code> at {ENV.scrollMarks.join(", ")}%.
              Heartbeat <code>{ENV.heartbeatEvent}</code> via <code>{ENV.heartbeatVendor}</code> every 5 seconds.
            </p>
            <p>
              <a href="/robots.txt">robots.txt</a>
              {" · "}
              <a href="/sitemap.xml">sitemap.xml</a>
            </p>
          </section>
          <p>
            {BRANCH === "stage"
              ? "You are on the stage branch. Copy, the container id, and one extra tag differ from main."
              : "You are on main. Stage uses a different container id and a staging banner."}
          </p>
          <ul className="grid">
            {skillPages.slice(0, 6).map((skill) => (
              <li key={skill.path}>
                <Link to={skill.path}>{skill.title}</Link>
                <span>{skill.summary}</span>
              </li>
            ))}
          </ul>
        </>
      }
    />
  );
}

function Catalog() {
  return (
    <Article
      page={pageByPath("/catalog")}
      extra={
        <ul className="grid">
          {skillPages.map((skill) => (
            <li key={skill.path}>
              <Link to={skill.path}>{skill.title}</Link>
              <span>{skill.summary}</span>
            </li>
          ))}
        </ul>
      }
    />
  );
}

function Skill() {
  const { pathname } = useLocation();
  const page = pageByPath(pathname);
  return (
    <Article
      page={page}
      extra={
        <ol>
          <li>Read the one-line goal.</li>
          <li>Open the playground and try a prompt that uses this skill.</li>
          <li>Check the dataLayer event named <code>{page.tag}</code>.</li>
        </ol>
      }
    />
  );
}

function Paths() {
  return (
    <Article
      page={pageByPath("/paths")}
      extra={
        <ul className="grid">
          <li>
            <strong>Builder</strong>
            <span>Prompt design, tool use, agents, deployment.</span>
          </li>
          <li>
            <strong>Evaluator</strong>
            <span>Evals, datasets, red teaming, guardrails.</span>
          </li>
          <li>
            <strong>Operator</strong>
            <span>Observability, caching, routing, cost control.</span>
          </li>
        </ul>
      }
    />
  );
}

function Labs() {
  return (
    <Article
      page={pageByPath("/labs")}
      extra={
        <ul>
          <li>Rewrite a vague prompt until the output fits a schema.</li>
          <li>Break a retrieval answer by removing the source chunk.</li>
          <li>Log token cost for the same task on two model sizes.</li>
        </ul>
      }
    />
  );
}

function Pricing() {
  return (
    <Article
      page={pageByPath("/pricing")}
      extra={
        <ul className="grid">
          <li>
            <strong>Studio</strong>
            <span>Free. Catalog and playground.</span>
          </li>
          <li>
            <strong>Team</strong>
            <span>{BRANCH === "stage" ? "Stage price: $39 / seat." : "Main price: $49 / seat."}</span>
          </li>
        </ul>
      }
    />
  );
}

function Notes() {
  return (
    <Article
      page={pageByPath("/notes")}
      extra={<p>Latest note: a tag that never reaches the network still shows up in the DOM. Both matter for a scan.</p>}
    />
  );
}

function About() {
  return (
    <Article
      page={pageByPath("/about")}
      extra={<p>Built as a React fixture with one container on main and another on stage.</p>}
    />
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Article
      page={pageByPath("/contact")}
      extra={
        <form
          onSubmit={(event) => {
            event.preventDefault();
            fireEvent("generate_lead", { form: "contact" });
            setSent(true);
          }}
        >
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Note
            <textarea name="note" required rows={4} />
          </label>
          <button type="submit">Send</button>
          {sent ? <p>Lead tag fired. Nothing was stored.</p> : null}
        </form>
      }
    />
  );
}

function Changelog() {
  return (
    <Article
      page={pageByPath("/changelog")}
      extra={
        <ul>
          <li>main uses {BRANCH === "main" ? GTM_ID : "GTM-AISKILL1"} and the production title.</li>
          <li>stage uses GTM-AISTAGE1, a stage banner, a $39 team price, and one extra stage pixel.</li>
        </ul>
      }
    />
  );
}

function Playground() {
  const [out, setOut] = useState("");
  return (
    <Article
      page={pageByPath("/playground")}
      extra={
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const prompt = new FormData(event.currentTarget).get("prompt");
            fireEvent("playground_run", { chars: String(prompt).length });
            setOut(`Echo from ${BRANCH}: ${prompt}`);
          }}
        >
          <label>
            Prompt
            <textarea name="prompt" required rows={4} defaultValue="Summarize retrieval in one sentence." />
          </label>
          <button type="submit">Run</button>
          {out ? <p>{out}</p> : null}
        </form>
      }
    />
  );
}

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/skills/:slug" element={<Skill />} />
        <Route path="/paths" element={<Paths />} />
        <Route path="/labs" element={<Labs />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/changelog" element={<Changelog />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
