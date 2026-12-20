import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { REGIONS, regionHref, rememberRegion } from "../../regions.js";
import { deployedAtLabel, getDeployedAtIso } from "../../utils/formatters.js";

const NAV_STYLES = {
  us: {
    barBg: "bg-sky-950 text-sky-100 border-b border-sky-800/40",
    selectCls: "border-sky-700 bg-sky-900 text-white",
    headerCls: "bg-white/95 border-b border-sky-100 text-slate-900 backdrop-blur-md",
    brandAccent: "text-sky-600",
    badgeCls: "bg-teal-50 text-teal-700 border border-teal-200",
    activeLink: "bg-sky-600 text-white shadow-sm",
    idleLink: "text-slate-600 hover:bg-sky-50 hover:text-sky-900",
    mobileBg: "bg-white border-t border-sky-100",
    mobileBtn: "border-sky-200 bg-sky-50 text-sky-900",
  },
  india: {
    barBg: "bg-emerald-950 text-emerald-100 border-b border-emerald-800/40",
    selectCls: "border-emerald-700 bg-emerald-900 text-white",
    headerCls: "bg-white/95 border-b border-emerald-100 text-slate-900 backdrop-blur-md",
    brandAccent: "text-emerald-600",
    badgeCls: "bg-sky-50 text-sky-700 border border-sky-200",
    activeLink: "bg-emerald-600 text-white shadow-sm",
    idleLink: "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900",
    mobileBg: "bg-white border-t border-emerald-100",
    mobileBtn: "border-emerald-200 bg-emerald-50 text-emerald-900",
  },
  canada: {
    barBg: "bg-zinc-950 text-amber-100 border-b border-zinc-800",
    selectCls: "border-zinc-700 bg-zinc-900 text-amber-50",
    headerCls: "bg-white/95 border-b border-zinc-200 text-zinc-900 backdrop-blur-md",
    brandAccent: "text-amber-700",
    badgeCls: "bg-zinc-900 text-amber-300 border border-amber-500/30",
    activeLink: "bg-zinc-900 text-amber-300 shadow-sm",
    idleLink: "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950",
    mobileBg: "bg-white border-t border-zinc-200",
    mobileBtn: "border-zinc-300 bg-zinc-100 text-zinc-900",
  },
  australia: {
    barBg: "bg-indigo-950 text-indigo-100 border-b border-indigo-800/50",
    selectCls: "border-indigo-700 bg-indigo-900 text-white",
    headerCls: "bg-white/95 border-b border-violet-100 text-indigo-950 backdrop-blur-md",
    brandAccent: "text-violet-600",
    badgeCls: "bg-violet-50 text-violet-700 border border-violet-200",
    activeLink: "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-sm",
    idleLink: "text-slate-600 hover:bg-violet-50 hover:text-violet-900",
    mobileBg: "bg-white border-t border-violet-100",
    mobileBtn: "border-violet-200 bg-violet-50 text-violet-900",
  },
  russia: {
    barBg: "bg-black text-zinc-300 border-b border-zinc-800",
    selectCls: "border-zinc-700 bg-zinc-900 text-white",
    headerCls: "bg-zinc-950/95 border-b border-zinc-800 text-white backdrop-blur-md",
    brandAccent: "text-red-500",
    badgeCls: "bg-red-600/15 text-red-400 border border-red-500/30",
    activeLink: "bg-red-600 text-white shadow-sm",
    idleLink: "text-zinc-300 hover:bg-zinc-900 hover:text-white",
    mobileBg: "bg-zinc-950 border-t border-zinc-800",
    mobileBtn: "border-zinc-700 bg-zinc-900 text-white",
  },
};

export function CountryNav({ region, navItems, logoIcon }) {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const deployedIso = getDeployedAtIso();
  const theme = NAV_STYLES[region.id] || NAV_STYLES.us;

  function handleRegionChange(event) {
    const val = event.target.value;
    if (val === "global") {
      navigate("/global");
      return;
    }
    rememberRegion(val);
    navigate(regionHref(val, "/"));
  }

  return (
    <header className={`sticky top-0 z-40 ${theme.headerCls}`}>
      {/* Top utility strip: Region dropdown + Last deployment time */}
      <div className={theme.barBg}>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            <select
              aria-label="Region"
              value={region.id}
              onChange={handleRegionChange}
              className={`rounded-lg border px-2.5 py-0.5 text-xs font-medium outline-none ${theme.selectCls}`}
            >
              <option value="global">Global Portal</option>
              {REGIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.flag} {item.name} ({item.currency})
                </option>
              ))}
            </select>
          </div>
          <time className="font-mono text-[11px] opacity-85" dateTime={deployedIso}>
            Last deployment {deployedAtLabel(deployedIso)}
          </time>
        </div>
      </div>

      {/* Country Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to={`/${region.id}/`} className="flex items-center gap-2.5 shrink-0">
          {logoIcon}
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight">
              {region.brand}
              <span className={theme.brandAccent}>.</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-65">
              {region.flag} {region.sector} · {region.currency}
            </span>
          </span>
        </Link>

        <nav aria-label={`${region.name} navigation`} className="hidden flex-wrap items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  isActive ? theme.activeLink : theme.idleLink
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className={`hidden rounded-full px-3 py-1 text-[11px] font-semibold sm:inline-block ${theme.badgeCls}`}>
            {region.currency}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold xl:hidden ${theme.mobileBtn}`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label={`${region.name} mobile navigation`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`overflow-hidden xl:hidden ${theme.mobileBg}`}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-4 sm:grid-cols-3 sm:px-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                      isActive ? theme.activeLink : theme.idleLink
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
