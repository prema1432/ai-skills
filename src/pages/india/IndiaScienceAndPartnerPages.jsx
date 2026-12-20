import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, Factory, Loader2, MapPin, Microscope, Phone, ShieldCheck } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { INDIA_CERTIFICATIONS, INDIA_DISTRIBUTORS } from "../../data/india/distributors.js";
import { INDIA_IMAGES } from "../../data/india/products.js";
import { INDIA_FACILITIES, INDIA_QA_CONTROLS, INDIA_RESEARCH_PIPELINE } from "../../data/india/research.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";

export function IndiaResearchPage() {
  useDocumentTitle("Research & Development", "Brightleaf Pharma Hyderabad Genome Valley formulation and biosimilar R&D.", "india", "Brightleaf Pharma");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
                <Microscope className="h-4 w-4" /> Hyderabad Genome Valley
              </span>
              <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Research &amp; Development</h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                120 formulation scientists focused on thermostable peptides, pediatric dispersible formulations, and
                high-yield recombinant biosimilars tailored for Indian climatic conditions.
              </p>
            </div>
            <div className="lg:col-span-6">
              <SafeImage src={INDIA_IMAGES.researchLab} alt="Brightleaf R&D Laboratory" className="h-80 w-full rounded-3xl object-cover shadow-xl" />
            </div>
          </div>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {INDIA_RESEARCH_PIPELINE.map((item) => (
              <StaggerItem key={item.id} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-sky-50 px-3 py-1 font-mono text-xs font-semibold text-sky-700">{item.phase}</span>
                <h2 className="font-display mt-4 text-xl font-bold text-slate-900">{item.molecule}</h2>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                <p className="mt-4 text-xs font-semibold text-emerald-700">{item.focus} · {item.site}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaManufacturingPage() {
  useDocumentTitle("Manufacturing", "WHO-GMP sterile biologics and oral solid dosage manufacturing in India.", "india", "Brightleaf Pharma");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
            <Factory className="h-4 w-4" /> Indian Production Units
          </span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Manufacturing Facilities</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Automated isolator fill-finish lines and high-speed bilayer tablet presses across Telangana and Maharashtra.
          </p>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {INDIA_FACILITIES.map((plant) => (
              <StaggerItem key={plant.name} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                <span className="font-mono text-xs font-bold text-sky-700">{plant.compliance}</span>
                <h2 className="font-display mt-3 text-xl font-bold text-slate-900">{plant.name}</h2>
                <p className="mt-2 text-sm text-slate-600">{plant.focus}</p>
                <p className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 font-mono text-xs font-semibold text-emerald-800">
                  Capacity: {plant.capacity}
                </p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaQualityPage() {
  useDocumentTitle("Quality Assurance", "NABL ISO 17025 potency testing, Zone IVb stability, and CDSCO QA.", "india", "Brightleaf Pharma");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
            <ShieldCheck className="h-4 w-4" /> Zero Defect Protocol
          </span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Quality Assurance</h1>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDIA_QA_CONTROLS.map((qa) => (
              <div key={qa.stage} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{qa.standard}</p>
                <h2 className="font-display mt-2 text-lg font-bold text-slate-900">{qa.stage}</h2>
                <p className="mt-2 font-mono text-sm font-semibold text-sky-700">{qa.metric}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDIA_CERTIFICATIONS.map((c) => (
              <div key={c.code} className="rounded-2xl bg-emerald-950 p-5 text-white">
                <p className="font-mono text-lg font-bold text-emerald-300">{c.code}</p>
                <p className="mt-1 text-xs text-emerald-100/80">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaDistributorsPage() {
  useDocumentTitle("Distributors", "Brightleaf Pharma Indian C&F cold-chain hubs and distributor registration.", "india", "Brightleaf Pharma");
  const { notify } = useToast();
  const [registered, setRegistered] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(values) {
    await new Promise((r) => setTimeout(r, 600));
    setRegistered(values);
    notify(`Distributor application logged for ${values.firmName}`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">National Cold-Chain Network</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-slate-900">Indian Distributors &amp; C&amp;F Hubs</h1>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {INDIA_DISTRIBUTORS.map((d) => (
              <div key={d.id} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">{d.region}</span>
                <h2 className="font-display mt-3 text-xl font-bold text-slate-900">{d.partnerName}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-emerald-600" /> {d.hub}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-800">{d.coldCapacity}</span>
                  <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-sky-800">{d.pincodes}</span>
                </div>
                <p className="mt-3 text-xs font-medium text-slate-500">SLA: {d.sla}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-10">
            <h2 className="font-display text-2xl font-bold text-slate-900">Distributor Registration</h2>
            <p className="mt-1 text-sm text-slate-600">Apply as an authorized stockist or C&amp;F partner with valid Form 20B/21B Drug License.</p>
            {registered ? (
              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>Application received for <strong>{registered.firmName}</strong> ({registered.state}).</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
                <FormField id="dist-firm" label="Firm / Stockist Name" theme="light" placeholder="Deccan Pharma Enterprises" error={errors.firmName} registerProps={register("firmName", { required: "Firm name is required." })} />
                <FormField id="dist-dl" label="Drug License No (20B/21B)" theme="light" placeholder="MH-MZ1-442910" error={errors.dlNumber} registerProps={register("dlNumber", { required: "Drug license number is required." })} />
                <FormField id="dist-email" label="Business Email" type="email" theme="light" placeholder="ops@stockist.in" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                <FormField id="dist-state" label="State / Zone" theme="light" placeholder="Maharashtra" error={errors.state} registerProps={register("state", { required: "State is required." })} />
                <div className="sm:col-span-2">
                  <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Submit Distributor Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function IndiaContactPage() {
  useDocumentTitle("Contact Us", "Product enquiries, business partnerships, and corporate contact for Brightleaf Pharma India.", "india", "Brightleaf Pharma");
  const { notify } = useToast();
  const [tab, setTab] = useState("contact");
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setSent(true);
    notify("Submitted to Brightleaf Pharma India Desk");
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">Corporate &amp; Clinical Desks</span>
            <h1 className="font-display text-4xl font-bold text-slate-900">Contact Brightleaf Pharma</h1>
            <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm space-y-2 text-sm text-slate-700">
              <p className="font-bold text-slate-900">Mumbai Corporate HQ</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-600" /> Lower Parel &amp; Bhiwandi Cold Vault, Mumbai 400013</p>
              <p className="flex items-center gap-2 font-mono text-xs"><Phone className="h-4 w-4 text-sky-600" /> +91 22 4890 2100</p>
            </div>
            <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm space-y-2 text-sm text-slate-700">
              <p className="font-bold text-slate-900">Hyderabad Genome Valley R&amp;D</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-600" /> Plot 42, Phase II, Turkapally, Hyderabad 500078</p>
              <p className="flex items-center gap-2 font-mono text-xs"><Phone className="h-4 w-4 text-sky-600" /> +91 40 6712 4400</p>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              {[
                ["contact", "General Contact"],
                ["product", "Product Enquiry"],
                ["partnership", "Business Partnership"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id);
                    setSent(false);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    tab === id ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-emerald-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {sent ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                <p className="font-semibold">Enquiry submitted ({tab}). Our India team will respond within 1 business day.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-3 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white">
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="ind-c-name" label="Full Name" theme="light" placeholder="Rohan Kulkarni" error={errors.name} registerProps={register("name", { required: "Name is required." })} />
                  <FormField id="ind-c-email" label="Email" type="email" theme="light" placeholder="rohan@pharma.in" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                </div>
                <FormField id="ind-c-pin" label="City / PIN Code" theme="light" placeholder="Mumbai 400013" error={errors.city} registerProps={register("city", { required: "City or PIN is required." })} />
                <FormField id="ind-c-msg" label={tab === "partnership" ? "Partnership Proposal" : tab === "product" ? "Product & Quantity Needed" : "Message"} theme="light" error={errors.message}>
                  <textarea id="ind-c-msg" rows={4} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm" {...register("message", { required: "Message is required." })} />
                </FormField>
                <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700">
                  {isSubmitting ? "Submitting…" : `Submit ${tab === "partnership" ? "Partnership Enquiry" : tab === "product" ? "Product Enquiry" : "Message"}`}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
