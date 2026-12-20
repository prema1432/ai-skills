import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { PageTransition } from "../../components/animations/MotionPrimitives.jsx";
import { useToast } from "../../components/common/ToastContext.jsx";
import { FormField } from "../../components/forms/FormField.jsx";
import { RUSSIA_INSURANCE_TIERS, RUSSIA_SAMPLE_BOOKINGS } from "../../data/russia/bookings.js";
import { RUSSIA_CARS } from "../../data/russia/cars.js";
import { RUSSIA_LOCATIONS } from "../../data/russia/locations.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatRUB } from "../../utils/formatters.js";

export function RussiaCheckoutPage() {
  useDocumentTitle("Booking Checkout", "Complete your Russian car rental reservation in RUB.", "russia", "Vektor Drive");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const initialCar = RUSSIA_CARS.find((c) => c.id === searchParams.get("car"))?.id || RUSSIA_CARS[0].id;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      carId: initialCar,
      pickup: RUSSIA_LOCATIONS[0].label,
      dropoff: RUSSIA_LOCATIONS[1].label,
      days: 3,
      insuranceId: "osago",
      customerName: "",
      phone: "",
    },
  });

  const selectedCarId = watch("carId");
  const days = Number(watch("days")) || 1;
  const insId = watch("insuranceId");
  const car = RUSSIA_CARS.find((c) => c.id === selectedCarId) || RUSSIA_CARS[0];
  const ins = RUSSIA_INSURANCE_TIERS.find((t) => t.id === insId) || RUSSIA_INSURANCE_TIERS[0];
  const totalRub = (car.dailyPriceRub + ins.dailyRub) * Math.max(1, days);

  async function onSubmit(values) {
    await new Promise((r) => setTimeout(r, 650));
    const code = `VK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    notify(`Reservation ${code} confirmed in RUB`);
    navigate("/russia/confirmation", {
      state: {
        code,
        carName: car.name,
        customer: values.customerName,
        pickup: values.pickup,
        dropoff: values.dropoff,
        days: Math.max(1, days),
        totalRub,
      },
    });
  }

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-14 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">Reservation Checkout</span>
            <h1 className="font-display mt-2 text-3xl font-bold">Booking Details</h1>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="ru-chk-car" label="Selected Vehicle">
                  <select id="ru-chk-car" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" {...register("carId")}>
                    {RUSSIA_CARS.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} ({formatRUB(c.dailyPriceRub)}/day)</option>
                    ))}
                  </select>
                </FormField>
                <FormField id="ru-chk-days" label="Rental Days" type="number" error={errors.days} registerProps={register("days", { required: "Enter rental days", min: { value: 1, message: "Min 1 day" } })} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="ru-chk-pick" label="Pickup Depot">
                  <select id="ru-chk-pick" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" {...register("pickup")}>
                    {RUSSIA_LOCATIONS.map((l) => (
                      <option key={l.id} value={l.label}>{l.label}</option>
                    ))}
                  </select>
                </FormField>
                <FormField id="ru-chk-drop" label="Drop-off Depot">
                  <select id="ru-chk-drop" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" {...register("dropoff")}>
                    {RUSSIA_LOCATIONS.map((l) => (
                      <option key={l.id} value={l.label}>{l.label}</option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField id="ru-chk-ins" label="Insurance Protection">
                <select id="ru-chk-ins" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" {...register("insuranceId")}>
                  {RUSSIA_INSURANCE_TIERS.map((t) => (
                    <option key={t.id} value={t.id}>{t.name} (+{formatRUB(t.dailyRub)}/day)</option>
                  ))}
                </select>
              </FormField>

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="ru-chk-name" label="Driver Full Name" placeholder="Ivan Sokolov" error={errors.customerName} registerProps={register("customerName", { required: "Driver name is required." })} />
                <FormField id="ru-chk-phone" label="Russian Phone (+7)" type="tel" placeholder="+7 916 555 0199" error={errors.phone} registerProps={register("phone", { required: "Phone is required." })} />
              </div>

              <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3.5 text-sm font-semibold text-white hover:bg-red-500">
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                Confirm Demo Booking · {formatRUB(totalRub)}
              </button>
            </form>
          </div>

          <div className="space-y-4 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold">Price Summary (RUB)</h2>
            <p className="text-sm text-zinc-400">{car.name}</p>
            <div className="space-y-2 border-y border-zinc-800 py-4 text-sm">
              <div className="flex justify-between"><span>Base Rate ({days} days)</span><span className="font-mono">{formatRUB(car.dailyPriceRub * days)}</span></div>
              <div className="flex justify-between"><span>{ins.name}</span><span className="font-mono">{formatRUB(ins.dailyRub * days)}</span></div>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total Estimate</span>
              <span className="font-mono text-red-400">{formatRUB(totalRub)}</span>
            </div>
            <p className="text-xs text-zinc-500">Demo checkout only — no payment is processed.</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function RussiaConfirmationPage() {
  useDocumentTitle("Booking Confirmation", "Your Russian vehicle reservation voucher.", "russia", "Vektor Drive");
  const { state } = useLocation();
  const fallback = RUSSIA_SAMPLE_BOOKINGS[0];
  const booking = state || {
    code: fallback.code,
    carName: "BMW 530d xDrive M-Sport",
    customer: fallback.customer,
    pickup: fallback.pickup,
    dropoff: fallback.dropoff,
    days: fallback.days,
    totalRub: fallback.totalRub,
  };

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-16 text-white lg:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-red-500/30 bg-zinc-900 p-8 shadow-2xl">
            <div className="flex items-center gap-3 text-red-400">
              <CheckCircle2 className="h-8 w-8" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider">Voucher Issued · {booking.code}</p>
                <h1 className="font-display text-3xl font-bold text-white">Booking Confirmed</h1>
              </div>
            </div>
            <div className="mt-6 space-y-3 rounded-2xl bg-zinc-950 p-5 text-sm">
              <p><span className="text-zinc-400">Driver:</span> <strong>{booking.customer}</strong></p>
              <p><span className="text-zinc-400">Vehicle:</span> <strong>{booking.carName}</strong></p>
              <p><span className="text-zinc-400">Pickup:</span> {booking.pickup}</p>
              <p><span className="text-zinc-400">Drop-off:</span> {booking.dropoff}</p>
              <p><span className="text-zinc-400">Duration:</span> {booking.days} days</p>
              <p className="font-mono text-lg font-bold text-red-400">Total: {formatRUB(booking.totalRub)}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/russia/cars" className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white">Browse Fleet</Link>
              <Link to="/russia/" className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm font-semibold text-zinc-200">Return Home</Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function RussiaAccountAndContactPages({ mode }) {
  const title = mode === "login" ? "Login" : mode === "register" ? "Customer Registration" : "Contact / Support";
  useDocumentTitle(title, `${title} — Vektor Drive Russia.`, "russia", "Vektor Drive");
  const { notify } = useToast();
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
    notify(`Vektor Drive ${title} submitted (demo)`);
    reset();
  }

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-400">
              <ShieldCheck className="h-4 w-4" /> Vektor Drive Russia
            </span>
            <h1 className="font-display mt-2 text-3xl font-bold">{title}</h1>

            {done ? (
              <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-600/10 p-5">
                <p className="font-semibold">{title} completed (frontend demo).</p>
                <button type="button" onClick={() => setDone(false)} className="mt-3 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white">Reset</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
                {mode !== "login" && (
                  <FormField id="ru-acc-name" label="Full Name" placeholder="Alexei Morozov" error={errors.name} registerProps={register("name", { required: "Full name is required." })} />
                )}
                <FormField id="ru-acc-email" label="Email" type="email" placeholder="driver@vektordrive.ru" error={errors.email} registerProps={register("email", { required: "Email is required.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email." } })} />
                {mode === "register" && (
                  <FormField id="ru-acc-lic" label="Driver's License Number" placeholder="77 24 891022" error={errors.license} registerProps={register("license", { required: "License number is required." })} />
                )}
                {mode !== "contact" ? (
                  <FormField id="ru-acc-pwd" label="Password" type="password" placeholder="Min 6 characters" error={errors.password} registerProps={register("password", { required: "Password is required.", minLength: { value: 6, message: "Min 6 chars." } })} />
                ) : (
                  <FormField id="ru-sup-msg" label="Booking Enquiry / Roadside Support" error={errors.message}>
                    <textarea id="ru-sup-msg" rows={4} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white" {...register("message", { required: "Please write your enquiry." })} />
                  </FormField>
                )}
                <button type="submit" disabled={isSubmitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500">
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {mode === "login" ? "Sign In" : mode === "register" ? "Register Driver Profile" : "Send Support Enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
