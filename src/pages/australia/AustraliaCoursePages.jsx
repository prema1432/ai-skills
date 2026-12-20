import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, GraduationCap, Loader2, Sparkles, Star } from "lucide-react";
import { AnimatedCounter, ImageReveal, PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { SearchForm } from "../../components/forms/SearchForm.jsx";
import { AUSTRALIA_COURSES, AUSTRALIA_IMAGES } from "../../data/australia/courses.js";
import { AUSTRALIA_INSTRUCTORS } from "../../data/australia/instructors.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatAUD } from "../../utils/formatters.js";

export function AustraliaHomePage() {
  useDocumentTitle("LMS Home", "LMT Learning Australia — Industry-aligned certificates, live cohorts, and digital credentials.", "australia", "LMT Learning");

  return (
    <PageTransition>
      <section className="grid-bg-light bg-gradient-to-b from-white via-violet-50/70 to-blue-50/50 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-violet-700">
              <Sparkles className="h-3.5 w-3.5" /> Sydney · Melbourne · Brisbane · Perth
            </span>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Modern Australian EdTech built for{" "}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                career mastery.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Hands-on cloud, FHIR digital health, data science, and UX cohorts priced in AUD with interactive student
              progress dashboards and verified credentials.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/australia/courses" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:opacity-95">
                Explore Courses (AUD) <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/australia/dashboard" className="inline-flex items-center gap-2 rounded-2xl border border-violet-200 bg-white px-6 py-3.5 text-sm font-semibold text-violet-900 transition hover:bg-violet-50">
                Open Student Dashboard
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-violet-100 shadow-2xl">
              <SafeImage src={AUSTRALIA_IMAGES.heroCampus} alt="LMT Learning Australia cohort workshop" className="h-[420px] w-full object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="border-y border-violet-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { label: "Active ANZ Learners", val: 5400, suffix: "+" },
            { label: "Course Completion Rate", val: 92, suffix: "%" },
            { label: "Employer Partners", val: 160, suffix: "+" },
            { label: "Live Campuses", val: 4, suffix: " Cities" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5">
              <p className="font-display text-3xl font-bold text-violet-700">
                <AnimatedCounter value={s.val} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Accredited Cohorts</span>
              <h2 className="font-display mt-2 text-3xl font-bold text-indigo-950">Popular Courses</h2>
            </div>
            <Link to="/australia/courses" className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700">
              All Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AUSTRALIA_COURSES.map((c) => (
              <StaggerItem key={c.id} className="flex flex-col justify-between overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
                <div>
                  <SafeImage src={c.image} alt={c.title} className="h-44 w-full object-cover" />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-violet-700">{c.category}</span>
                      <span className="font-mono text-blue-700">{formatAUD(c.priceAud)}</span>
                    </div>
                    <h3 className="font-display mt-3 text-lg font-bold text-indigo-950">{c.title}</h3>
                    <p className="mt-2 text-xs text-slate-600">{c.durationWeeks} weeks · {c.level}</p>
                  </div>
                </div>
                <div className="border-t border-slate-100 p-4">
                  <Link to={`/australia/courses/${c.id}`} className="block w-full rounded-xl bg-violet-600 py-2 text-center text-xs font-semibold text-white hover:bg-violet-700">
                    Inspect Syllabus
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

export function AustraliaCoursesPage() {
  useDocumentTitle("Courses Catalogue", "Browse accredited Australian LMT Learning courses in AUD.", "australia", "LMT Learning");
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const courses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUSTRALIA_COURSES.filter((c) => {
      const cOk = cat === "All" || c.category === cat;
      const qOk = !q || c.title.toLowerCase().includes(q) || c.summary.toLowerCase().includes(q);
      return cOk && qOk;
    });
  }, [cat, query]);

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-violet-700">AUD Catalogue</span>
              <h1 className="font-display mt-2 text-4xl font-bold text-indigo-950">Courses Catalogue</h1>
            </div>
            <div className="w-full lg:w-80">
              <SearchForm theme="light" buttonClass="bg-violet-600 text-white hover:bg-violet-700" value={query} onSearch={setQuery} placeholder="Search Cloud, FHIR, AI…" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {["All", "Cloud & Engineering", "HealthTech", "Data & AI", "Design & Product"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCat(item)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  cat === item ? "bg-violet-600 text-white" : "border border-violet-200 bg-white text-slate-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <StaggerContainer key={`${cat}-${query}`} className="mt-10 grid gap-6 md:grid-cols-2">
            {courses.map((c) => (
              <StaggerItem key={c.id} className="grid overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <SafeImage src={c.image} alt={c.title} className="h-52 w-full object-cover sm:h-full" />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-violet-700">{c.category}</span>
                      <span className="inline-flex items-center gap-1 text-amber-600">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {c.rating}
                      </span>
                    </div>
                    <h2 className="font-display mt-2 text-xl font-bold text-indigo-950">{c.title}</h2>
                    <p className="mt-2 text-sm text-slate-600">{c.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="font-mono text-base font-bold text-blue-700">{formatAUD(c.priceAud)}</span>
                    <Link to={`/australia/courses/${c.id}`} className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700">
                      Course Details
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function AustraliaCourseDetailsPage() {
  const { courseId } = useParams();
  const course = AUSTRALIA_COURSES.find((c) => c.id === courseId) || AUSTRALIA_COURSES[0];
  const instructor = AUSTRALIA_INSTRUCTORS.find((i) => i.id === course.instructorId) || AUSTRALIA_INSTRUCTORS[0];
  useDocumentTitle(course.title, course.summary, "australia", "LMT Learning");
  const { notify } = useToast();
  const [enrolled, setEnrolled] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 550));
    setEnrolled(true);
    notify(`Enrolled in ${course.title}`);
    reset();
  }

  return (
    <PageTransition>
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link to="/australia/courses" className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
            <ArrowLeft className="h-4 w-4" /> Back to Courses
          </Link>

          <div className="mt-6 grid gap-10 rounded-3xl border border-violet-100 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <SafeImage src={course.image} alt={course.title} className="h-72 w-full rounded-2xl object-cover" />
              <div>
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">{course.category} · {course.level}</span>
                <h1 className="font-display mt-3 text-3xl font-bold text-indigo-950">{course.title}</h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{course.summary}</p>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-indigo-950">Course Modules &amp; Assessments</h2>
                <div className="mt-4 space-y-3">
                  {course.modules.map((m, idx) => (
                    <div key={m.id} className="flex items-center justify-between rounded-2xl border border-violet-100 bg-violet-50/40 p-4 text-sm">
                      <div>
                        <p className="font-semibold text-indigo-950">Module {idx + 1}: {m.title}</p>
                        <p className="text-xs text-slate-500">{m.lessons} lessons · Assessment: {m.assessment}</p>
                      </div>
                      <BookOpen className="h-4 w-4 text-violet-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-violet-100 bg-gradient-to-br from-indigo-950 to-violet-950 p-6 text-white">
                <p className="text-xs uppercase tracking-wider text-violet-300">Cohort Tuition</p>
                <p className="font-display mt-1 text-4xl font-bold">{formatAUD(course.priceAud)}</p>
                <p className="mt-1 text-xs text-violet-200">{course.campus} · {course.durationWeeks} weeks</p>
                <div className="mt-5 border-t border-white/15 pt-4 text-xs">
                  <p className="text-violet-300">Lead Instructor</p>
                  <p className="mt-1 font-semibold">{instructor.name} ({instructor.city})</p>
                </div>
              </div>

              <div className="rounded-3xl border border-violet-100 bg-violet-50/50 p-6">
                <h3 className="font-display text-xl font-bold text-indigo-950">Course Enrolment</h3>
                {enrolled ? (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-violet-200 bg-white p-4 text-sm text-indigo-950">
                    <CheckCircle2 className="h-5 w-5 text-violet-600" />
                    <span>Enrolment confirmed for <strong>{course.title}</strong> (demo).</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 space-y-3">
                    <FormField id="au-enr-name" label="Student Name" theme="light" placeholder="Liam Gallagher" error={errors.name} registerProps={register("name", { required: "Name is required." })} />
                    <FormField id="au-enr-email" label="Email" type="email" theme="light" placeholder="liam@uni.edu.au" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                    <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white hover:bg-violet-700">
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <GraduationCap className="h-4 w-4" />}
                      Enrol in Cohort
                    </button>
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
