import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Loader2, Mail, Phone, Scale } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { CANADA_AGENTS } from "../../data/canada/agents.js";
import { CANADA_PROPERTIES } from "../../data/canada/properties.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatCAD } from "../../utils/formatters.js";

export function CanadaAgentsPage() {
  useDocumentTitle("Agents Directory", "Licensed Canadian real estate brokers across Toronto, Vancouver, and Montreal.", "canada", "Harbor & Pine Realty");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">Licensed Advisory Team</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-zinc-900">Agents Directory</h1>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {CANADA_AGENTS.map((agent) => (
              <StaggerItem key={agent.id} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
                <SafeImage src={agent.image} alt={agent.name} className="h-64 w-full object-cover object-top" />
                <div className="p-6">
                  <span className="rounded-full bg-zinc-900 px-3 py-1 text-[11px] font-semibold text-amber-300">{agent.city}</span>
                  <h2 className="font-display mt-3 text-xl font-bold text-zinc-900">{agent.name}</h2>
                  <p className="text-xs font-medium text-amber-700">{agent.title}</p>
                  <p className="mt-2 text-sm text-zinc-600">{agent.bio}</p>
                  <p className="mt-3 font-mono text-xs text-zinc-500">{agent.volumeCad} · {agent.license}</p>
                  <Link to={`/canada/agents/${agent.id}`} className="mt-4 inline-block text-xs font-semibold text-zinc-900 hover:text-amber-700">
                    Open Agent Profile →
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

export function CanadaAgentProfilePage() {
  const { agentId } = useParams();
  const agent = CANADA_AGENTS.find((a) => a.id === agentId) || CANADA_AGENTS[0];
  useDocumentTitle(agent.name, agent.bio, "canada", "Harbor & Pine Realty");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link to="/canada/agents" className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-amber-700">
            <ArrowLeft className="h-4 w-4" /> Back to Agents Directory
          </Link>
          <div className="mt-6 grid gap-8 rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl md:grid-cols-12">
            <div className="md:col-span-5">
              <SafeImage src={agent.image} alt={agent.name} className="h-72 w-full rounded-2xl object-cover object-top" />
            </div>
            <div className="space-y-4 md:col-span-7">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">{agent.city}</span>
              <h1 className="font-display text-3xl font-bold text-zinc-900">{agent.name}</h1>
              <p className="text-sm font-medium text-amber-700">{agent.title}</p>
              <p className="text-sm leading-relaxed text-zinc-600">{agent.bio}</p>
              <div className="space-y-1.5 font-mono text-xs text-zinc-700">
                <p>Closed Volume: {agent.volumeCad} · {agent.experience}</p>
                <p>Languages: {agent.languages.join(", ")}</p>
                <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-amber-700" /> {agent.phone}</p>
                <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-amber-700" /> {agent.email}</p>
              </div>
              <Link to="/canada/contact" className="inline-block rounded-xl bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-amber-300">
                Book Consultation with {agent.name}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function CanadaComparePage() {
  useDocumentTitle("Property Comparison", "Side-by-side CAD price, square footage, and specification comparison.", "canada", "Harbor & Pine Realty");
  const [leftId, setLeftId] = useState(CANADA_PROPERTIES[0].id);
  const [rightId, setRightId] = useState(CANADA_PROPERTIES[1].id);
  const left = CANADA_PROPERTIES.find((p) => p.id === leftId) || CANADA_PROPERTIES[0];
  const right = CANADA_PROPERTIES.find((p) => p.id === rightId) || CANADA_PROPERTIES[1];

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
            <Scale className="h-4 w-4" /> Side-by-Side Matrix
          </span>
          <h1 className="font-display mt-2 text-4xl font-bold text-zinc-900">Property Comparison</h1>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <select value={leftId} onChange={(e) => setLeftId(e.target.value)} aria-label="First property" className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold">
              {CANADA_PROPERTIES.map((p) => (
                <option key={p.id} value={p.id}>{p.title} ({p.city})</option>
              ))}
            </select>
            <select value={rightId} onChange={(e) => setRightId(e.target.value)} aria-label="Second property" className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold">
              {CANADA_PROPERTIES.map((p) => (
                <option key={p.id} value={p.id}>{p.title} ({p.city})</option>
              ))}
            </select>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-950 text-amber-300">
                <tr>
                  <th className="p-4">Specification</th>
                  <th className="p-4">{left.title}</th>
                  <th className="p-4">{right.title}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {[
                  ["City", left.city, right.city],
                  ["Category", `${left.type} · ${left.subType}`, `${right.type} · ${right.subType}`],
                  ["Price (CAD)", formatCAD(left.priceCad), formatCAD(right.priceCad)],
                  ["Area (sqft)", `${left.sqft.toLocaleString("en-CA")} sqft`, `${right.sqft.toLocaleString("en-CA")} sqft`],
                  ["Price / sqft", formatCAD(Math.round(left.priceCad / left.sqft)), formatCAD(Math.round(right.priceCad / right.sqft))],
                  ["Bed / Bath", `${left.bedrooms} / ${left.bathrooms}`, `${right.bedrooms} / ${right.bathrooms}`],
                  ["Status", left.status, right.status],
                ].map(([label, a, b]) => (
                  <tr key={label}>
                    <td className="p-4 font-semibold text-zinc-500">{label}</td>
                    <td className="p-4 font-mono text-zinc-900">{a}</td>
                    <td className="p-4 font-mono text-zinc-900">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function CanadaContactPage() {
  useDocumentTitle("Schedule a Visit", "Property enquiry, visit scheduling, mortgage enquiry, and agent registration in Canada.", "canada", "Harbor & Pine Realty");
  const { notify } = useToast();
  const [mode, setMode] = useState("visit");
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setDone(true);
    notify(`Canada real estate ${mode} request submitted`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">Harbor &amp; Pine Concierge</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-zinc-900">Contact &amp; Property Desk</h1>

          <div className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex flex-wrap gap-2 border-b border-zinc-100 pb-4">
              {[
                ["visit", "Schedule a Visit"],
                ["enquiry", "Property Enquiry"],
                ["mortgage", "Mortgage Enquiry"],
                ["agent", "Agent Registration"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMode(id);
                    setDone(false);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    mode === id ? "bg-zinc-900 text-amber-300" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {done ? (
              <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-zinc-900">
                <CheckCircle2 className="h-6 w-6 text-amber-700" />
                <div>
                  <p className="font-semibold">Canadian desk request confirmed ({mode}).</p>
                  <button type="button" onClick={() => setDone(false)} className="mt-2 text-xs font-semibold underline">
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="ca-name" label="Full Name" theme="light" placeholder="Noah Pelletier" error={errors.name} registerProps={register("name", { required: "Full name is required." })} />
                  <FormField id="ca-email" label="Email" type="email" theme="light" placeholder="noah@example.ca" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                </div>
                {mode !== "agent" ? (
                  <FormField id="ca-prop" label="Property of Interest" theme="light">
                    <select id="ca-prop" className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm" {...register("property")}>
                      {CANADA_PROPERTIES.map((p) => (
                        <option key={p.id} value={p.title}>{p.title} — {formatCAD(p.priceCad)}</option>
                      ))}
                    </select>
                  </FormField>
                ) : (
                  <FormField id="ca-lic" label="Provincial Brokerage License (RECO / BCFSA / OACIQ)" theme="light" placeholder="RECO #4719000" error={errors.license} registerProps={register("license", { required: "License number is required." })} />
                )}
                {mode === "visit" && (
                  <FormField id="ca-date" label="Preferred Viewing Date" type="date" theme="light" error={errors.date} registerProps={register("date", { required: "Select a viewing date." })} />
                )}
                {mode === "mortgage" && (
                  <FormField id="ca-down" label="Estimated Down Payment (CAD)" theme="light" placeholder="$650,000 CAD" error={errors.down} registerProps={register("down", { required: "Enter estimated down payment." })} />
                )}
                <FormField id="ca-notes" label="Notes" theme="light" error={errors.notes}>
                  <textarea id="ca-notes" rows={3} className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm" {...register("notes", { required: "Please include brief details." })} />
                </FormField>
                <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-amber-300 hover:bg-zinc-800">
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
