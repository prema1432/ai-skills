import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";

export function TagEvidencePage({ region }) {
  const { pathname } = useLocation();
  const [rows, setRows] = useState([]);
  useDocumentTitle(
    "Tag Metric Evidence",
    "Versions of every tag fired on this page.",
    region.id,
    region.brand,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      const evidence = window.__aisTagEvidence;
      setRows(evidence?.page === pathname ? evidence.rows : []);
    }, 200);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-slate-950">Tag metric evidence</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {region.brand} · {pathname}. Each row is a tag fired on this page and the version in that request. The same list is in the browser console under [metrics].
        </p>
        <p className="mt-4 font-mono text-xs text-slate-500">{rows.length} tag rows</p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-3 py-2">Tag</th>
                <th className="px-3 py-2">Version</th>
                <th className="px-3 py-2">Kind</th>
                <th className="px-3 py-2">Event</th>
                <th className="px-3 py-2">Market</th>
                <th className="px-3 py-2">Version check</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.tag}-${row.event}-${index}`} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-900">{row.tag}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.version}</td>
                  <td className="px-3 py-2">{row.kind}</td>
                  <td className="px-3 py-2">{row.event}</td>
                  <td className="px-3 py-2">{row.market || "—"}</td>
                  <td className="px-3 py-2 text-xs text-slate-600">{row.versionCheck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
