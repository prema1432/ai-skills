import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Award, CheckCircle2, Loader2, ShieldCheck, Star } from "lucide-react";
import { PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { AUSTRALIA_COURSES, AUSTRALIA_LEARNING_PATHS } from "../../data/australia/courses.js";
import { AUSTRALIA_INSTRUCTORS } from "../../data/australia/instructors.js";
import { AUSTRALIA_STUDENT_PROFILE } from "../../data/australia/students.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatAUD } from "../../utils/formatters.js";

export function AustraliaDashboardPage() {
  useDocumentTitle("Student Dashboard", "Track course modules, grades, and verified Australian certificates.", "australia", "LMT Learning");
  const { notify } = useToast();
  const [progress, setProgress] = useState(AUSTRALIA_STUDENT_PROFILE.initialProgress);
  const enrolledCourses = AUSTRALIA_COURSES.filter((c) => AUSTRALIA_STUDENT_PROFILE.enrolledCourseIds.includes(c.id));

  function toggleModule(courseId, moduleId) {
    setProgress((prev) => {
      const current = prev[courseId]?.completedModules || [];
      const exists = current.includes(moduleId);
      const nextModules = exists ? current.filter((id) => id !== moduleId) : [...current, moduleId];
      return {
        ...prev,
        [courseId]: { ...prev[courseId], completedModules: nextModules },
      };
    });
    notify("Updated module completion state", "info");
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-indigo-950 via-violet-900 to-blue-900 p-8 text-white shadow-xl">
            <div>
              <span className="font-mono text-xs text-violet-200">{AUSTRALIA_STUDENT_PROFILE.studentId} · {AUSTRALIA_STUDENT_PROFILE.campus}</span>
              <h1 className="font-display mt-1 text-3xl font-bold">Welcome back, {AUSTRALIA_STUDENT_PROFILE.name}</h1>
            </div>
            <Link to="/australia/courses" className="rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-indigo-950">
              Browse More Courses
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {enrolledCourses.map((course) => {
              const completed = progress[course.id]?.completedModules || [];
              const pct = Math.round((completed.length / course.modules.length) * 100);
              return (
                <div key={course.id} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">{course.category}</span>
                    <span className="font-mono text-xs font-bold text-blue-700">{progress[course.id]?.grade}</span>
                  </div>
                  <h2 className="font-display mt-3 text-xl font-bold text-indigo-950">{course.title}</h2>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>Completion Progress</span>
                      <span className="font-mono">{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-violet-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-600 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div className="mt-5 space-y-2">
                    {course.modules.map((mod) => {
                      const done = completed.includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModule(course.id, mod.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                            done ? "border-violet-300 bg-violet-50 text-indigo-950" : "border-slate-200 bg-white text-slate-600"
                          }`}
                        >
                          <span className="font-medium">{mod.title}</span>
                          <CheckCircle2 className={`h-4 w-4 ${done ? "text-violet-600" : "text-slate-300"}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
            <h2 className="font-display flex items-center gap-2 text-xl font-bold text-indigo-950">
              <Award className="h-5 w-5 text-violet-600" /> Earned Digital Certificates
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {AUSTRALIA_STUDENT_PROFILE.certificates.map((cert) => (
                <div key={cert.id} className="rounded-2xl border border-violet-100 bg-violet-50/50 p-4">
                  <p className="font-semibold text-indigo-950">{cert.title}</p>
                  <p className="mt-1 font-mono text-xs text-blue-700">{cert.credentialCode} · Issued {cert.issuedAt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function AustraliaInstructorsPage() {
  useDocumentTitle("Instructor Directory", "Meet LMT Learning Australian academic and industry instructors.", "australia", "LMT Learning");
  const { notify } = useToast();
  const [applied, setApplied] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit(values) {
    await new Promise((r) => setTimeout(r, 550));
    setApplied(true);
    notify(`Instructor application submitted for ${values.name}`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-700">ANZ Faculty</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-indigo-950">Instructor Directory</h1>

          <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
            {AUSTRALIA_INSTRUCTORS.map((inst) => (
              <StaggerItem key={inst.id} className="overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
                <SafeImage src={inst.image} alt={inst.name} className="h-64 w-full object-cover object-top" />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-blue-700">{inst.city}</span>
                    <span className="inline-flex items-center gap-1 text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {inst.rating}
                    </span>
                  </div>
                  <h2 className="font-display mt-2 text-xl font-bold text-indigo-950">{inst.name}</h2>
                  <p className="text-xs font-semibold text-violet-700">{inst.role}</p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">{inst.credentials}</p>
                  <p className="mt-3 text-sm text-slate-600">{inst.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <div className="mt-12 rounded-3xl border border-violet-100 bg-white p-6 shadow-lg sm:p-8">
            <h2 className="font-display text-2xl font-bold text-indigo-950">Instructor Registration</h2>
            <p className="mt-1 text-sm text-slate-600">Apply to teach live cohorts or publish micro-credentials on LMT Learning Australia.</p>
            {applied ? (
              <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-indigo-950">
                Instructor application logged! Academic review team will contact you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 grid gap-4 sm:grid-cols-3">
                <FormField id="au-inst-name" label="Full Name" theme="light" placeholder="Dr. Ethan Clarke" error={errors.name} registerProps={register("name", { required: "Name is required." })} />
                <FormField id="au-inst-email" label="Work Email" type="email" theme="light" placeholder="ethan@rmit.edu.au" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                <FormField id="au-inst-topic" label="Domain Specialty" theme="light" placeholder="Cloud Security / FHIR" error={errors.topic} registerProps={register("topic", { required: "Specialty is required." })} />
                <div className="sm:col-span-3">
                  <button type="submit" disabled={isSubmitting} className="rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-700">
                    {isSubmitting ? "Submitting…" : "Apply as Instructor"}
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

export function AustraliaPathsPage() {
  useDocumentTitle("Learning Paths", "Structured Australian career learning tracks at LMT Learning.", "australia", "LMT Learning");

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Career Tracks</span>
          <h1 className="font-display mt-2 text-4xl font-bold text-indigo-950">Learning Paths</h1>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {AUSTRALIA_LEARNING_PATHS.map((p) => (
              <div key={p.id} className="flex flex-col justify-between rounded-3xl border border-violet-100 bg-white p-6 shadow-sm">
                <div>
                  <span className="rounded-full bg-violet-50 px-3 py-1 font-mono text-xs font-semibold text-violet-700">{p.duration}</span>
                  <h2 className="font-display mt-4 text-2xl font-bold text-indigo-950">{p.title}</h2>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {p.outcomes.map((o) => (
                      <li key={o} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blue-600" /> {o}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono text-lg font-bold text-violet-700">{formatAUD(p.tuitionAud)}</span>
                  <Link to="/australia/courses" className="text-xs font-semibold text-blue-700 hover:underline">View Courses →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function AustraliaAuthAndContactPages({ mode }) {
  const title = mode === "login" ? "Login" : mode === "register" ? "Student Registration" : "Contact / Support";
  useDocumentTitle(title, `${title} — LMT Learning Australia.`, "australia", "LMT Learning");
  const { notify } = useToast();
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const pwd = watch("password", "");

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setDone(true);
    notify(`LMT Learning ${title} completed (demo)`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-violet-100 bg-white p-8 shadow-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700">
              <ShieldCheck className="h-4 w-4" /> LMT Learning Australia
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold text-indigo-950">{title}</h1>

            {done ? (
              <div className="mt-6 space-y-3 rounded-2xl border border-violet-200 bg-violet-50 p-5 text-indigo-950">
                <p className="font-semibold">{title} successful (frontend demo).</p>
                <div className="flex gap-3">
                  <Link to="/australia/dashboard" className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white">Go to Dashboard</Link>
                  <button type="button" onClick={() => setDone(false)} className="text-xs font-semibold underline">Reset</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                {mode !== "login" && (
                  <FormField id="au-auth-name" label="Full Name" theme="light" placeholder="Charlotte Wilson" error={errors.name} registerProps={register("name", { required: "Full name is required." })} />
                )}
                <FormField id="au-auth-email" label="Email" type="email" theme="light" placeholder="student@lmtlearning.edu.au" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                {mode !== "contact" ? (
                  <FormField id="au-auth-pwd" label="Password" type="password" theme="light" placeholder="Min 6 characters" error={errors.password} registerProps={register("password", { required: "Password is required.", minLength: { value: 6, message: "Min 6 characters." } })} />
                ) : (
                  <FormField id="au-sup-msg" label="Support Topic" theme="light" error={errors.message}>
                    <textarea id="au-sup-msg" rows={4} className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm" {...register("message", { required: "Enter your support message." })} />
                  </FormField>
                )}
                {mode === "register" && (
                  <FormField id="au-auth-cpwd" label="Confirm Password" type="password" theme="light" placeholder="Repeat password" error={errors.confirm} registerProps={register("confirm", { required: "Confirm password.", validate: (v) => v === pwd || "Passwords do not match." })} />
                )}
                <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold text-white">
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {mode === "login" ? "Sign In" : mode === "register" ? "Create Student Account" : "Send Support Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
