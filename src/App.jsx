import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { BRANCH, ENV, GTM_ID, SITE_LABEL } from "./branch";
import { applyConsent, fireEvent, firePage, fireScroll, pushLayer, readConsent } from "./fire";
import { pageByPath, pages } from "./pages";

const skillPages = pages.filter((page) => page.path.startsWith("/skills/"));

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

const ASSET_URLS = [
  "/assets/mark.svg",
  "/favicon.svg",
  "/icons.svg",
  "/assets/hero-block.css",
  "/assets/ping.js",
  "/assets/sample.json",
];

const IMAGE_URLS = [
  "/assets/images/cover.png",
  "/assets/images/studio.png",
  "/assets/images/lab.png",
  "/assets/images/notes.png",
  "/assets/images/mark-photo.png",
  "/assets/images/banner.png",
];

const STYLE_URLS = [
  "/assets/hero-block.css",
  "/assets/styles/base.css",
  "/assets/styles/type.css",
  "/assets/styles/layout.css",
  "/assets/styles/theme.css",
  "/assets/styles/motion.css",
  "/assets/styles/print.css",
];

function callAssets(page) {
  ASSET_URLS.forEach((url) => {
    const href = `${url}?branch=${BRANCH}&page=${encodeURIComponent(page.slug)}`;
    if (url.endsWith(".css")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    } else if (url.endsWith(".js")) {
      const script = document.createElement("script");
      script.src = href;
      script.async = true;
      document.body.appendChild(script);
    } else if (url.endsWith(".json")) {
      fetch(href);
    } else {
      const image = new Image();
      image.src = href;
    }
  });
  STYLE_URLS.forEach((url) => {
    const href = `${url}?branch=${BRANCH}&page=${encodeURIComponent(page.slug)}`;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  });
  IMAGE_URLS.forEach((url) => {
    const href = `${url}?branch=${BRANCH}&page=${encodeURIComponent(page.slug)}`;
    const image = new Image();
    image.src = href;
  });
  pushLayer({
    event: "asset_call",
    branch: BRANCH,
    page: page.slug,
    count: ASSET_URLS.length,
    assets: ASSET_URLS,
  });
  pushLayer({
    event: "image_call",
    branch: BRANCH,
    page: page.slug,
    count: IMAGE_URLS.length,
    images: IMAGE_URLS,
  });
  pushLayer({
    event: "style_call",
    branch: BRANCH,
    page: page.slug,
    count: STYLE_URLS.length,
    styles: STYLE_URLS,
  });
}

function Shell({ children }) {
  const { pathname } = useLocation();
  const page = pageByPath(pathname);

  useEffect(() => {
    document.title = `${page.title} · ${SITE_LABEL} · ${BRANCH}`;
    firePage(page);
    callAssets(page);
    applyConsent();
    const again = () => {
      applyConsent();
      firePage(page);
    };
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

  return (
    <div className={`app branch-${BRANCH}`}>
      <p className="env-banner">{ENV.banner}</p>
      <p className="asset-strip">
        {IMAGE_URLS.map((url) => (
          <img key={url} src={`${url}?branch=${BRANCH}`} alt="" />
        ))}
        Image calls: {IMAGE_URLS.length}
      </p>
      <p className="style-note">Style calls: {STYLE_URLS.length}</p>
      <header className="top">
        <Link to="/" className="brand">
          {SITE_LABEL}
        </Link>
        <span className="pill">{BRANCH}</span>
        <span className="muted">{GTM_ID}</span>
        <time className="muted" dateTime={__DEPLOYED_AT__}>
          Last deployment {deployedAtLabel()}
        </time>
        <nav>
          <Link to="/labs">Labs</Link>
          <Link to="/contact">Contact</Link>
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
          <label><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /> Analytics, scroll</label>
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
        Tag <code>{page.tag}</code> · {page.vendors.length} vendors:{" "}
        {page.vendors.map(([name]) => name).join(", ")}
      </p>
      {extra}
      <LongScroll />
    </article>
  );
}

const scrollBlocks = Array.from({ length: 24 }, (_, index) => index + 1);

function LongScroll() {
  return (
    <div className="long-scroll">
      {scrollBlocks.map((number) => (
        <section key={number} className="scroll-block">
          <p className="kicker">Scroll {number} / 24</p>
          <h2>A long page on purpose</h2>
          <p>
            Section {number} keeps this route tall so scroll-depth tags can fire on the way down.
            The block fades and shifts while you move.
          </p>
        </section>
      ))}
    </div>
  );
}

function HeavyAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const dots = Array.from({ length: 420 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4,
      radius: 2 + Math.random() * 8,
    }));
    let hue = 0;
    let frame = 0;
    function draw() {
      context.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((dot, index) => {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1;
        if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1;
        context.fillStyle = `hsl(${(index * 17 + hue) % 360} 70% 45%)`;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fill();
      });
      hue += 1;
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="heavy" aria-label="Heavy animation">
      <canvas ref={canvasRef} width={900} height={520} />
      <div className="orbit">
        {Array.from({ length: 96 }, (_, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.04}s` }} />
        ))}
      </div>
    </div>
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
              Last deployment <time dateTime={__DEPLOYED_AT__}>{deployedAtLabel()}</time>.
            </p>
            <p>
              <a href="/robots.txt">robots.txt</a>
              {" · "}
              <a href="/sitemap.xml">sitemap.xml</a>
            </p>
          </section>
          <HomeInteractions />
          <StepForm />
        </>
      }
    />
  );
}

const stepFields = {
  builder: {
    step2: [
      ["tool", "Tool name"],
      ["language", "Language"],
    ],
    step3: [
      ["target", "Deploy target"],
      ["repo", "Repository"],
    ],
  },
  evaluator: {
    step2: [
      ["dataset", "Dataset"],
      ["metric", "Metric"],
    ],
    step3: [
      ["samples", "Sample size"],
      ["threshold", "Pass threshold"],
    ],
  },
  operator: {
    step2: [
      ["environment", "Environment"],
      ["budget", "Monthly budget"],
    ],
    step3: [
      ["channel", "Alert channel"],
      ["owner", "On-call owner"],
    ],
  },
};

function HomeInteractions() {
  const actions = [
    ["click_labs_card", "Labs card"],
    ["click_contact_card", "Contact card"],
    ["click_sitemap_card", "Sitemap card"],
  ];
  return (
    <div className="interactions">
      <p className="kicker">Interactions</p>
      {actions.map(([event, label]) => (
        <button key={event} type="button" onClick={() => fireEvent(event, { page: "home" })}>
          {label}
        </button>
      ))}
    </div>
  );
}

function StepForm() {
  const [step, setStep] = useState(1);
  const [track, setTrack] = useState("builder");
  const [values, setValues] = useState({});
  const [done, setDone] = useState(false);
  const fields = step === 1 ? [] : stepFields[track][step === 2 ? "step2" : "step3"];

  function chooseTrack(next) {
    setTrack(next);
    setValues({});
    fireEvent("form_step_1_select", { track: next });
  }

  function go(nextStep) {
    setStep(nextStep);
    fireEvent(`form_step_${nextStep}`, { track, step: nextStep });
  }

  return (
    <form
      className="steps"
      onSubmit={(event) => {
        event.preventDefault();
        if (step < 3) {
          go(step + 1);
          return;
        }
        fireEvent("form_step_3_submit", { track, ...values });
        setDone(true);
      }}
    >
      <p className="kicker">Step form · {step} of 3</p>
      <p>{["Track", "Details", "Handoff"][step - 1]}</p>
      {step === 1 ? (
        <label>
          Track
          <select value={track} onChange={(event) => chooseTrack(event.target.value)}>
            <option value="builder">Builder</option>
            <option value="evaluator">Evaluator</option>
            <option value="operator">Operator</option>
          </select>
        </label>
      ) : (
        fields.map(([name, label]) => (
          <label key={name}>
            {label}
            <input
              name={name}
              value={values[name] || ""}
              onChange={(event) => {
                const value = event.target.value;
                setValues((current) => ({ ...current, [name]: value }));
              }}
              onBlur={() => fireEvent(`form_field_${track}_${name}`, { track, field: name })}
            />
          </label>
        ))
      )}
      <div className="step-actions">
        {step > 1 ? (
          <button type="button" className="ghost" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : null}
        <button type="submit">{step === 3 ? "Finish" : "Next"}</button>
      </div>
      {done ? <p>Step 3 submitted for {track}. Tags fired for each step.</p> : null}
    </form>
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
        <>
          <p>This is the heavy page. A canvas loop and 96 spinning nodes keep painting after load.</p>
          <HeavyAnimation />
          <ul>
            <li>Rewrite a vague prompt until the output fits a schema.</li>
            <li>Break a retrieval answer by removing the source chunk.</li>
            <li>Log token cost for the same task on two model sizes.</li>
          </ul>
        </>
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
        <Route path="/labs" element={<Labs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
