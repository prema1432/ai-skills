import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, QrCode, ThermometerSnowflake } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { SearchForm } from "../../components/forms/SearchForm.jsx";
import { INDIA_CATEGORIES, INDIA_PRODUCTS } from "../../data/india/products.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatINR } from "../../utils/formatters.js";

export function IndiaCataloguePage() {
  useDocumentTitle("Product Catalogue", "Browse Brightleaf Pharma India formulations, biologics, and critical care products.", "india", "Brightleaf Pharma");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const products = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INDIA_PRODUCTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.salt.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">WHO-GMP Formulations</span>
              <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Product Catalogue</h1>
              <p className="mt-2 text-base text-slate-600">Filter by therapeutic class or search active pharmaceutical ingredient (API).</p>
            </div>
            <div className="w-full lg:w-80">
              <SearchForm theme="light" buttonClass="bg-emerald-600 text-white hover:bg-emerald-700" value={query} onSearch={setQuery} placeholder="Search salt or product…" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {INDIA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-emerald-600 text-white"
                    : "border border-emerald-200 bg-white text-slate-700 hover:border-emerald-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <StaggerContainer key={`${category}-${query}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((prod) => (
              <StaggerItem key={prod.id} className="flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm">
                <div>
                  <SafeImage src={prod.image} alt={prod.name} className="h-52 w-full object-cover" />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">{prod.category}</span>
                      <span className="font-mono text-sky-700">{formatINR(prod.priceInr)}</span>
                    </div>
                    <h2 className="font-display mt-3 text-xl font-bold text-slate-900">{prod.name}</h2>
                    <p className="mt-1 font-mono text-xs text-slate-500">{prod.salt}</p>
                    <p className="mt-2 text-sm text-slate-600">{prod.indications}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
                  <span className="text-xs font-medium text-slate-500">{prod.packSize}</span>
                  <Link to={`/en-in/products/${prod.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900">
                    Product Details <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaProductDetailsPage() {
  const { productId } = useParams();
  const product = INDIA_PRODUCTS.find((p) => p.id === productId) || INDIA_PRODUCTS[0];
  useDocumentTitle(product.name, product.indications, "india", "Brightleaf Pharma");
  const { notify } = useToast();
  const [enquired, setEnquired] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setEnquired(true);
    notify(`Product enquiry submitted for ${product.name}`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link to="/en-in/catalogue" className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900">
            <ArrowLeft className="h-4 w-4" /> Back to Product Catalogue
          </Link>

          <div className="mt-6 grid gap-10 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <SafeImage src={product.image} alt={product.name} className="h-72 w-full rounded-2xl object-cover" />
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-xs space-y-1.5">
                <p className="flex items-center gap-2 font-semibold text-emerald-900">
                  <QrCode className="h-4 w-4 text-emerald-600" /> Batch: {product.batchCode}
                </p>
                <p className="flex items-center gap-2 text-sky-800">
                  <ThermometerSnowflake className="h-4 w-4 text-sky-600" /> {product.schedule}
                </p>
                <p className="text-slate-600">{product.bioequivalence}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">{product.category}</span>
                <h1 className="font-display mt-3 text-3xl font-bold text-slate-900">{product.name}</h1>
                <p className="mt-1 font-mono text-sm text-emerald-700">{product.salt}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">INR MRP</p>
                  <p className="font-mono text-lg font-bold text-slate-900">{formatINR(product.priceInr)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Strength</p>
                  <p className="font-semibold text-slate-900">{product.strength}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Manufacturing Site</p>
                  <p className="font-semibold text-slate-900">{product.plant}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{product.indications}</p>

              <div className="border-t border-slate-100 pt-5">
                <h2 className="font-display text-lg font-bold text-slate-900">Product / Hospital Bulk Enquiry</h2>
                {enquired ? (
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Enquiry logged for {product.name}. COA &amp; institutional quote sent (demo).</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 grid gap-3 sm:grid-cols-2">
                    <FormField
                      id="ind-pe-org"
                      label="Hospital / Pharmacy Name"
                      theme="light"
                      placeholder="Apollo Specialty Pharmacy"
                      error={errors.org}
                      registerProps={register("org", { required: "Organization name is required." })}
                    />
                    <FormField
                      id="ind-pe-email"
                      label="Email"
                      type="email"
                      theme="light"
                      placeholder="buyer@clinic.in"
                      error={errors.email}
                      registerProps={register("email", {
                        required: "Email is required.",
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." },
                      })}
                    />
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                      >
                        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                        Request COA &amp; Bulk Quote
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
