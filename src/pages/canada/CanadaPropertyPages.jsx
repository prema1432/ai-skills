import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bath, BedDouble, CheckCircle2, MapPin, Maximize2, Scale } from "lucide-react";
import { AnimatedCounter, ImageReveal, PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { SearchForm } from "../../components/forms/SearchForm.jsx";
import { CANADA_AGENTS } from "../../data/canada/agents.js";
import { CANADA_IMAGES, CANADA_PROPERTIES } from "../../data/canada/properties.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatCAD } from "../../utils/formatters.js";

function PropertyCard({ property }) {
  return (
    <StaggerItem className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div>
        <div className="relative overflow-hidden">
          <SafeImage src={property.image} alt={property.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute left-4 top-4 rounded-full bg-zinc-950/85 px-3 py-1 text-[11px] font-semibold text-amber-300">
            {property.type} · {property.status}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-amber-600" /> {property.city}
            </span>
            <span className="font-mono text-sm font-bold text-zinc-950">{formatCAD(property.priceCad)}</span>
          </div>
          <h3 className="font-display mt-2 text-xl font-bold text-zinc-900">{property.title}</h3>
          <p className="mt-1 text-xs text-zinc-500">{property.address}</p>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-zinc-100 pt-4 text-xs font-medium text-zinc-700">
            {property.bedrooms > 0 && (
              <span className="inline-flex items-center gap-1"><BedDouble className="h-3.5 w-3.5 text-amber-700" /> {property.bedrooms} Bed</span>
            )}
            <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5 text-amber-700" /> {property.bathrooms} Bath</span>
            <span className="inline-flex items-center gap-1"><Maximize2 className="h-3.5 w-3.5 text-amber-700" /> {property.sqft.toLocaleString("en-CA")} sqft</span>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-100 px-6 py-4">
        <Link to={`/canada/properties/${property.id}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-amber-700">
          View Property Details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </StaggerItem>
  );
}

export function CanadaHomePage() {
  useDocumentTitle("Real Estate Home", "Harbor & Pine Realty — Luxury residential estates and AAA commercial properties across Canada.", "canada", "Harbor & Pine Realty");

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              Toronto · Vancouver · Montreal · Calgary
            </span>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Architectural residences &amp; <span className="text-amber-300">Canadian real estate.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Curated residential estates, Coal Harbour waterfront penthouses, and LEED Platinum commercial assets priced transparently in CAD.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/canada/listings" className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300">
                Browse CAD Listings <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/canada/compare" className="inline-flex items-center gap-2 rounded-2xl border border-zinc-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400/50">
                <Scale className="h-4 w-4 text-amber-300" /> Compare Properties
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-amber-400/20 shadow-2xl">
              <SafeImage src={CANADA_IMAGES.heroEstate} alt="Luxury Canadian architectural residence" className="h-[420px] w-full object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { label: "Total Portfolio Volume (CAD)", val: 900, prefix: "$", suffix: "M+" },
            { label: "Canadian Cities Served", val: 4, suffix: " Hubs" },
            { label: "Licensed Advisors", val: 42, suffix: "+" },
            { label: "Avg Days to Close", val: 21, suffix: " Days" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-zinc-200 bg-[#faf9f6] p-5">
              <p className="font-display text-3xl font-bold text-zinc-900">
                <AnimatedCounter value={s.val} prefix={s.prefix || ""} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-zinc-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">Curated Collection</span>
              <h2 className="font-display mt-2 text-3xl font-bold text-zinc-900">Featured Canadian Properties</h2>
            </div>
            <Link to="/canada/listings" className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-amber-700">
              All Listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-3">
            {CANADA_PROPERTIES.slice(0, 3).map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function CanadaListingsPage({ fixedType = null }) {
  const title = fixedType === "Residential" ? "Residential Properties" : fixedType === "Commercial" ? "Commercial Properties" : "Property Listings";
  useDocumentTitle(title, `Browse ${title} in CAD across Toronto, Vancouver, Montreal, and Calgary.`, "canada", "Harbor & Pine Realty");
  const [city, setCity] = useState("All");
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState(fixedType || "All");

  const effectiveType = fixedType || typeFilter;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CANADA_PROPERTIES.filter((p) => {
      const tOk = effectiveType === "All" || p.type === effectiveType;
      const cOk = city === "All" || p.city.includes(city);
      const qOk = !q || p.title.toLowerCase().includes(q) || p.address.toLowerCase().includes(q);
      return tOk && cOk && qOk;
    });
  }, [effectiveType, city, query]);

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">CAD Portfolio</span>
              <h1 className="font-display mt-2 text-4xl font-bold text-zinc-900">{title}</h1>
            </div>
            <div className="w-full lg:w-80">
              <SearchForm theme="light" buttonClass="bg-zinc-900 text-amber-300 hover:bg-zinc-800" value={query} onSearch={setQuery} placeholder="Search Rosedale, Bay St…" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {!fixedType && (
              <div className="flex gap-1.5 rounded-full border border-zinc-200 bg-white p-1">
                {["All", "Residential", "Commercial"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTypeFilter(t)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      typeFilter === t ? "bg-zinc-900 text-amber-300" : "text-zinc-600"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {["All", "Toronto", "Vancouver", "Montreal", "Calgary"].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    city === c ? "bg-amber-400 text-zinc-950" : "border border-zinc-200 bg-white text-zinc-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <StaggerContainer key={`${effectiveType}-${city}-${query}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function CanadaPropertyDetailsPage() {
  const { propertyId } = useParams();
  const property = CANADA_PROPERTIES.find((p) => p.id === propertyId) || CANADA_PROPERTIES[0];
  const agent = CANADA_AGENTS.find((a) => a.id === property.agentId) || CANADA_AGENTS[0];
  useDocumentTitle(property.title, property.description, "canada", "Harbor & Pine Realty");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link to="/canada/listings" className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-amber-700">
            <ArrowLeft className="h-4 w-4" /> Back to Listings
          </Link>

          <div className="mt-6 grid gap-10 rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SafeImage src={property.image} alt={property.title} className="h-80 w-full rounded-2xl object-cover sm:h-96" />
              <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl bg-[#faf9f6] p-4 text-center">
                <div>
                  <p className="text-xs text-zinc-500">Asking Price</p>
                  <p className="font-mono text-lg font-bold text-zinc-950">{formatCAD(property.priceCad)}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Interior Area</p>
                  <p className="font-mono text-lg font-bold text-zinc-950">{property.sqft.toLocaleString("en-CA")} sqft</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Built</p>
                  <p className="font-mono text-lg font-bold text-zinc-950">{property.yearBuilt}</p>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div>
                <span className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-semibold text-amber-300">
                  {property.type} · {property.subType}
                </span>
                <h1 className="font-display mt-3 text-3xl font-bold text-zinc-900">{property.title}</h1>
                <p className="mt-1 text-sm text-zinc-500">{property.address}</p>
              </div>

              <p className="text-sm leading-relaxed text-zinc-600">{property.description}</p>

              <ul className="space-y-2 text-sm text-zinc-700">
                {property.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" /> {h}
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-zinc-200 bg-[#faf9f6] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Listing Advisor</p>
                <p className="mt-1 font-display text-lg font-bold text-zinc-900">{agent.name}</p>
                <p className="text-xs text-zinc-600">{agent.title}</p>
                <Link to={`/canada/agents/${agent.id}`} className="mt-2 inline-block text-xs font-semibold text-amber-700">
                  View Advisor Profile →
                </Link>
              </div>

              <Link to="/canada/contact" className="block w-full rounded-2xl bg-zinc-900 py-3.5 text-center text-sm font-semibold text-amber-300 transition hover:bg-zinc-800">
                Schedule a Private Visit / Mortgage Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
