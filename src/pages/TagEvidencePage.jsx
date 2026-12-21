import { useMemo, useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { regionHref } from "../regions.js";
import { pageTagVersions } from "../tags/fireTags.js";

const PIN_HASH = "5817ae4948371f9b6b7d94615c0704e6a13ba5a773938351ebd832d0fcdbdf2f";
const UNLOCK_KEY = "ais_metrics_unlock";

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function PageVersionTable({ pages }) {
  const [pagePath, setPagePath] = useState(pages[0]?.path || "/en-us/");
  const rows = useMemo(() => pageTagVersions(pagePath, "us"), [pagePath]);

  return (
    <div className="mt-8">
      <label className="block text-sm font-medium text-slate-800" htmlFor="metrics-page">
        Page
      </label>
      <select
        id="metrics-page"
        value={pagePath}
        onChange={(event) => setPagePath(event.target.value)}
        className="mt-2 w-full max-w-md rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
      >
        {pages.map((page) => (
          <option key={page.path} value={page.path}>
            {page.title} · {page.path}
          </option>
        ))}
      </select>
      <p className="mt-3 font-mono text-xs text-slate-500">{rows.length} tags on {pagePath}</p>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-3 py-2">Tag</th>
              <th className="px-3 py-2">Version</th>
              <th className="px-3 py-2">Kind</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${pagePath}-${row.tag}`} className="border-t border-slate-100">
                <td className="px-3 py-2 font-medium text-slate-900">{row.tag}</td>
                <td className="px-3 py-2 font-mono text-xs">{row.version}</td>
                <td className="px-3 py-2">{row.kind}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TagEvidencePage({ region }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(UNLOCK_KEY) === PIN_HASH);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const pages = region.pages.map((page) => ({
    title: page.title,
    path: regionHref(region.id, page.path),
  }));

  useDocumentTitle("Tag Metric Evidence", "Page-level tag versions.", region.id, region.brand);

  async function unlock(event) {
    event.preventDefault();
    const hash = await sha256(pin.trim());
    if (hash !== PIN_HASH) {
      setError("That PIN does not unlock this page.");
      setPin("");
      return;
    }
    sessionStorage.setItem(UNLOCK_KEY, hash);
    setUnlocked(true);
    setError("");
  }

  if (!unlocked) {
    return (
      <section className="bg-slate-50 py-16">
        <form onSubmit={unlock} className="mx-auto max-w-sm rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="font-display text-2xl font-semibold text-slate-950">Tag metrics</h1>
          <p className="mt-2 text-sm text-slate-600">Enter the PIN to open page-level tag versions.</p>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            aria-label="Metrics PIN"
            className="mt-4 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
          <button type="submit" className="mt-4 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white">
            Unlock
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-slate-950">Tag metric evidence</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {region.brand}. Pick a page to see the tags on that page and the version each one uses.
        </p>
        <PageVersionTable pages={pages} />
      </div>
    </section>
  );
}
