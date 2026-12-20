import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Layers, Sparkles } from "lucide-react";
import {
  FloatingOrb,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { usePageMetricsLogger } from "../../hooks/usePageMetricsLogger.js";
import { REGIONS, regionHref, rememberRegion } from "../../regions.js";
import { deployedAtLabel, getDeployedAtIso } from "../../utils/formatters.js";

const COUNTRY_SHOWCASE = {
  us: {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    tagline: "Level I Trauma, 3T MRI Diagnostics, Physician Directory & Patient Portal.",
    palette: "White · Sky Blue · Teal",
    accentCls: "from-sky-500/20 to-teal-500/20 border-sky-400/30",
    btnCls: "bg-sky-500 hover:bg-sky-400 text-slate-950",
  },
  india: {
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
    tagline: "WHO-GMP Formulations, Hyderabad R&D, NABL QA & Cold-Chain Distribution.",
    palette: "White · Green · Blue",
    accentCls: "from-emerald-500/20 to-sky-500/20 border-emerald-400/30",
    btnCls: "bg-emerald-500 hover:bg-emerald-400 text-emerald-950",
  },
  canada: {
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    tagline: "Residential Estates, AAA Commercial Towers, Agents & Property Comparison.",
    palette: "White · Charcoal · Gold",
    accentCls: "from-amber-500/20 to-zinc-500/20 border-amber-400/30",
    btnCls: "bg-amber-400 hover:bg-amber-300 text-zinc-950",
  },
  australia: {
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    tagline: "Accredited Tech & HealthTech Courses, Student Dashboard & Learning Paths.",
    palette: "Purple · Blue · White",
    accentCls: "from-violet-500/20 to-blue-500/20 border-violet-400/30",
    btnCls: "bg-violet-500 hover:bg-violet-400 text-white",
  },
  russia: {
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    tagline: "Instant Fleet Search, Executive AWD Sedans, Winter SUVs & Online Checkout.",
    palette: "Black · White · Red",
    accentCls: "from-red-500/20 to-zinc-500/20 border-red-400/30",
    btnCls: "bg-red-600 hover:bg-red-500 text-white",
  },
};

export function GlobalLandingPage() {
  useDocumentTitle("Global Country Selection", "Select one of five independent country-specific industry websites.", "global", "Global Multi-Industry Platform");
  usePageMetricsLogger({ regionId: "global", currency: "ALL", pageCount: REGIONS.length });
  const navigate = useNavigate();
  const deployedIso = getDeployedAtIso();

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#060b14] text-slate-50 grid-bg-dark relative overflow-hidden">
        <FloatingOrb className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl" duration={11} />
        <FloatingOrb className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" duration={13} />

        {/* Top Utility Bar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060b14]/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-slate-950 shadow-lg">
                <Globe className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-base font-bold leading-none text-white">Global Country Hub</p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">5 Independent Industry Platforms</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Region"
                value="global"
                onChange={(event) => {
                  const val = event.target.value;
                  if (val !== "global") {
                    rememberRegion(val);
                    navigate(regionHref(val, "/"));
                  }
                }}
                className="rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white outline-none focus:ring-2 focus:ring-sky-400"
              >
                <option value="global">Global Selection (/global)</option>
                {REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.flag} {r.name} — {r.sector}
                  </option>
                ))}
              </select>
              <time className="font-mono text-[11px] text-slate-400" dateTime={deployedIso}>
                Last deployment {deployedAtLabel(deployedIso)}
              </time>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Multi-Country Architecture · Isolated Datasets &amp; Themes
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-display mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Choose a country to launch its dedicated industry platform.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04 }}
              className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Each region operates as an independent multi-page experience with its own visual identity, localized
              currency, static mock datasets, and interactive forms.
            </motion.p>
          </div>

          <StaggerContainer immediate className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((region) => {
              const meta = COUNTRY_SHOWCASE[region.id];
              return (
                <StaggerItem
                  key={region.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-gradient-to-b from-slate-900/90 to-slate-950 p-1 shadow-2xl transition hover:-translate-y-1.5 ${meta.accentCls}`}
                >
                  <div>
                    <div className="relative h-52 overflow-hidden rounded-[20px]">
                      <SafeImage
                        src={meta.image}
                        alt={`${region.name} — ${region.sector}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        <span className="text-base">{region.flag}</span>
                        <span>{region.name}</span>
                      </div>
                      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-950">
                        {region.currency}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="font-semibold uppercase tracking-wider text-slate-200">{region.sector}</span>
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5" />
                          {region.pages.length} pages
                        </span>
                      </div>
                      <h2 className="font-display mt-2 text-2xl font-semibold text-white">{region.brand}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{meta.tagline}</p>
                      <p className="mt-3 font-mono text-[11px] text-slate-400">Palette: {meta.palette}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <Link
                      to={`/${region.id}/`}
                      onClick={() => rememberRegion(region.id)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${meta.btnCls}`}
                    >
                      Explore {region.name} ({region.currency})
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </main>
      </div>
    </PageTransition>
  );
}
