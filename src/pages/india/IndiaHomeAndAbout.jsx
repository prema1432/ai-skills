import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FlaskConical, Microscope, ShieldCheck, ThermometerSnowflake } from "lucide-react";
import {
  AnimatedCounter,
  ImageReveal,
  PageTransition,
  StaggerContainer,
  StaggerItem,
} from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { INDIA_CERTIFICATIONS } from "../../data/india/distributors.js";
import { INDIA_IMAGES, INDIA_PRODUCTS } from "../../data/india/products.js";
import { INDIA_FACILITIES, INDIA_RESEARCH_PIPELINE } from "../../data/india/research.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatINR } from "../../utils/formatters.js";

export function IndiaHomePage() {
  useDocumentTitle("Pharma Home", "Brightleaf Pharma India — WHO-GMP formulations, Hyderabad R&D, and cold-chain supply.", "india", "Brightleaf Pharma");

  return (
    <PageTransition>
      {/* Hero */}
      <section className="grid-bg-light bg-gradient-to-b from-white via-emerald-50/70 to-sky-50/40 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800"
            >
              <FlaskConical className="h-3.5 w-3.5 text-sky-600" />
              WHO-GMP &amp; CDSCO Pharmaceutical Manufacturer
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-display mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              Scientific formulations &amp; cold-chain biologics{" "}
              <span className="text-emerald-600">engineered in India.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              From Hyderabad Genome Valley biologics to 14,500+ Indian PIN codes, Brightleaf Pharma delivers
              NABL-assayed formulations, sterile injectables, and 2–8°C insulin logistics.
            </motion.p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/en-in/catalogue"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                Explore Product Catalogue <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/en-in/distributors"
                className="inline-flex items-center gap-2 rounded-2xl border border-sky-200 bg-white px-6 py-3.5 text-sm font-semibold text-sky-800 transition hover:bg-sky-50"
              >
                Become a Distributor
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                WHO-GMP &amp; ISO 17025
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ThermometerSnowflake className="h-4 w-4 text-sky-600" />
                2–8°C National Reefers
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-emerald-100 shadow-2xl">
              <SafeImage
                src={INDIA_IMAGES.labHero}
                alt="Brightleaf Pharma India sterile quality laboratory"
                className="h-[400px] w-full object-cover sm:h-[460px]"
              />
            </ImageReveal>
            <div className="mt-4 rounded-2xl border border-sky-200 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:w-80">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Hyderabad Genome Valley</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">28M Sterile Vials &amp; Pens / Yr</p>
              <p className="mt-0.5 font-mono text-xs text-emerald-700">Zone IVb Stability Certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-y border-emerald-100 bg-white">
        <StaggerContainer className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { label: "Indian PIN Codes Served", val: 14500, suffix: "+" },
            { label: "Oral Tablets / Year", val: 1.4, suffix: "B", dec: 1 },
            { label: "Cold-Chain SLA", val: 99.94, suffix: "%", dec: 2 },
            { label: "State C&F Hubs", val: 4, suffix: " Zones" },
          ].map((stat) => (
            <StaggerItem key={stat.label} className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
              <p className="font-display text-3xl font-bold text-emerald-700">
                <AnimatedCounter value={stat.val} decimals={stat.dec || 0} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Featured Formulations */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">INR Formulations</p>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-900">Featured Product Catalogue</h2>
            </div>
            <Link to="/en-in/catalogue" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
              Full Product Catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-3">
            {INDIA_PRODUCTS.slice(0, 3).map((prod) => (
              <StaggerItem key={prod.id} className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <SafeImage src={prod.image} alt={prod.name} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{prod.category}</span>
                    <span className="font-mono text-sky-700">{formatINR(prod.priceInr)}</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-slate-900">{prod.name}</h3>
                  <p className="mt-1 font-mono text-xs text-slate-500">{prod.salt}</p>
                  <Link
                    to={`/en-in/products/${prod.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                  >
                    Inspect Batch &amp; API Specs <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* R&D + Compliance Contrast Band */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-sky-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                <Microscope className="h-4 w-4" />
                R&amp;D &amp; Regulatory Quality
              </span>
              <h2 className="font-display mt-3 text-3xl font-bold">Active Molecules &amp; Global Certifications</h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
                Three WHO-GMP manufacturing sites across Hyderabad, Bhiwandi, and Pune backed by NABL Zone IVb stability chambers.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {INDIA_CERTIFICATIONS.map((c) => (
                  <div key={c.code} className="rounded-2xl border border-white/15 bg-white/5 p-3.5">
                    <p className="font-mono text-sm font-bold text-emerald-300">{c.code}</p>
                    <p className="mt-1 text-xs text-emerald-100/75">{c.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {INDIA_RESEARCH_PIPELINE.map((rd) => (
                <div key={rd.id} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">{rd.molecule}</h3>
                    <span className="rounded-full bg-sky-500/25 px-3 py-0.5 font-mono text-xs font-semibold text-sky-200">
                      {rd.phase}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-emerald-100/80">{rd.summary}</p>
                  <p className="mt-2 text-xs text-emerald-300">{rd.focus} · {rd.site}</p>
                </div>
              ))}
              <div className="pt-2">
                <Link to="/en-in/research" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white">
                  Explore R&amp;D &amp; {INDIA_FACILITIES.length} Manufacturing Plants <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaAboutPage() {
  useDocumentTitle("About Company", "About Brightleaf Pharma India — 22 years of WHO-GMP manufacturing & cold-chain trust.", "india", "Brightleaf Pharma");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Founded in Mumbai · 2004</span>
            <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">
              Advancing clinical quality and accessible biologics across India.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Brightleaf Pharma integrates API procurement, sterile biologics manufacturing in Hyderabad Genome Valley,
              and NABL quality laboratories to serve Indian hospitals and chronic-care families.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              {[
                "100% batch traceability via GS1 QR provenance from factory gate to pharmacy",
                "Zero third-party unverified stockists in our national supply chain",
                "Dedicated 2–8°C reefer hubs serving 14,500+ Indian PIN codes",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-emerald-100 shadow-xl">
              <SafeImage src={INDIA_IMAGES.pharmacyAisle} alt="Brightleaf Pharma corporate clinical hub" className="h-96 w-full object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
