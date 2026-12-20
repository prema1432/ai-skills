import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Car, CheckCircle2, Fuel, MapPin, Search, Settings2, Users } from "lucide-react";
import { ImageReveal, PageTransition, StaggerContainer, StaggerItem } from "../../components/animations/MotionPrimitives.jsx";
import { SafeImage } from "../../components/common/SafeImage.jsx";
import { RUSSIA_CARS, RUSSIA_CATEGORIES, RUSSIA_IMAGES } from "../../data/russia/cars.js";
import { RUSSIA_LOCATIONS } from "../../data/russia/locations.js";
import { useDocumentTitle } from "../../hooks/useDocumentTitle.js";
import { formatRUB } from "../../utils/formatters.js";

export function RussiaHomePage() {
  useDocumentTitle("Car Booking Home", "Vektor Drive Russia — Instant fleet booking across Moscow, Saint Petersburg, Sochi, and Kazan in RUB.", "russia", "Vektor Drive");
  const navigate = useNavigate();
  const [pickup, setPickup] = useState(RUSSIA_LOCATIONS[0].city);
  const [category, setCategory] = useState("All");

  function handleSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (pickup) params.set("city", pickup);
    if (category !== "All") params.set("category", category);
    navigate(`/russia/cars?${params.toString()}`);
  }

  return (
    <PageTransition>
      <section className="grid-bg-dark bg-gradient-to-b from-black via-zinc-950 to-zinc-900 py-14 text-white lg:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-600/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-red-400">
              Moscow · St. Petersburg · Sochi · Kazan
            </span>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Drive Russia in <span className="text-red-500">executive precision.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Winter-equipped sedans, AWD SUVs, and flagship sport tourers with 24/7 Sheremetyevo &amp; Pulkovo curbside delivery priced transparently in RUB.
            </p>

            {/* Search & Booking Widget */}
            <form onSubmit={handleSearch} className="mt-8 grid gap-3 rounded-3xl border border-zinc-800 bg-zinc-900/90 p-5 shadow-2xl sm:grid-cols-3">
              <div>
                <label htmlFor="ru-home-city" className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Pickup City</label>
                <select id="ru-home-city" value={pickup} onChange={(e) => setPickup(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white">
                  <option value="">All Russian Hubs</option>
                  {["Moscow", "Saint Petersburg", "Sochi", "Kazan"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ru-home-cat" className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Vehicle Class</label>
                <select id="ru-home-cat" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white">
                  {RUSSIA_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500">
                  <Search className="h-4 w-4" /> Find Cars
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden rounded-3xl border border-zinc-800 shadow-2xl">
              <SafeImage src={RUSSIA_IMAGES.heroCoupe} alt="Vektor Drive Russia flagship coupe" className="h-[420px] w-full object-cover" />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">Instant Dispatch</span>
              <h2 className="font-display mt-2 text-3xl font-bold">Featured Russian Fleet</h2>
            </div>
            <Link to="/russia/cars" className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300">
              View All Vehicles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-3">
            {RUSSIA_CARS.slice(0, 3).map((car) => (
              <StaggerItem key={car.id} className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                <SafeImage src={car.image} alt={car.name} className="h-52 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-red-600/20 px-3 py-1 text-red-400">{car.category}</span>
                    <span className="font-mono text-white">{formatRUB(car.dailyPriceRub)} / day</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold">{car.name}</h3>
                  <p className="mt-1 text-xs text-zinc-400">{car.city} · {car.transmission}</p>
                  <div className="mt-5 flex gap-2">
                    <Link to={`/russia/cars/${car.id}`} className="flex-1 rounded-xl border border-zinc-700 py-2 text-center text-xs font-semibold text-white hover:border-red-500">
                      Details
                    </Link>
                    <Link to={`/russia/checkout?car=${car.id}`} className="flex-1 rounded-xl bg-red-600 py-2 text-center text-xs font-semibold text-white hover:bg-red-500">
                      Book Now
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

export function RussiaCarsPage() {
  useDocumentTitle("Available Cars", "Browse and filter available rental cars across Russia in RUB.", "russia", "Vektor Drive");
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [city, setCity] = useState(searchParams.get("city") || "All");

  const cars = useMemo(() => {
    return RUSSIA_CARS.filter((car) => {
      const catOk = category === "All" || car.category === category;
      const cityOk = !city || city === "All" || car.city === city;
      return catOk && cityOk;
    });
  }, [category, city]);

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">Live Fleet Inventory</span>
          <h1 className="font-display mt-2 text-4xl font-bold">Available Cars</h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex flex-wrap gap-1.5">
              {RUSSIA_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === c.id ? "bg-red-600 text-white" : "border border-zinc-700 bg-zinc-900 text-zinc-300"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="Filter by Russian city" className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-white">
              <option value="All">All Cities</option>
              {["Moscow", "Saint Petersburg", "Sochi", "Kazan"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <StaggerContainer key={`${category}-${city}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <StaggerItem key={car.id} className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                <div>
                  <SafeImage src={car.image} alt={car.name} className="h-52 w-full object-cover" />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-red-400">{car.category}</span>
                      <span className="font-mono text-white">{formatRUB(car.dailyPriceRub)} / day</span>
                    </div>
                    <h2 className="font-display mt-2 text-xl font-bold">{car.name}</h2>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-red-500" /> {car.city}</span>
                      <span className="inline-flex items-center gap-1"><Settings2 className="h-3.5 w-3.5 text-red-500" /> {car.transmission}</span>
                      <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5 text-red-500" /> {car.seats} seats</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 border-t border-zinc-800 p-4">
                  <Link to={`/russia/cars/${car.id}`} className="flex-1 rounded-xl border border-zinc-700 py-2 text-center text-xs font-semibold hover:border-red-500">Car Details</Link>
                  <Link to={`/russia/checkout?car=${car.id}`} className="flex-1 rounded-xl bg-red-600 py-2 text-center text-xs font-semibold hover:bg-red-500">Reserve</Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}

export function RussiaCarDetailsPage() {
  const { carId } = useParams();
  const car = RUSSIA_CARS.find((c) => c.id === carId) || RUSSIA_CARS[0];
  useDocumentTitle(car.name, `${car.name} rental in ${car.city} priced in RUB.`, "russia", "Vektor Drive");

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link to="/russia/cars" className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400">
            <ArrowLeft className="h-4 w-4" /> Back to Fleet
          </Link>

          <div className="mt-6 grid gap-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SafeImage src={car.image} alt={car.name} className="h-80 w-full rounded-2xl object-cover" />
            </div>
            <div className="space-y-5 lg:col-span-6">
              <span className="rounded-full bg-red-600/20 px-3 py-1 text-xs font-semibold text-red-400">{car.brand} · {car.category}</span>
              <h1 className="font-display text-3xl font-bold">{car.name}</h1>
              <p className="font-mono text-2xl font-bold text-white">{formatRUB(car.dailyPriceRub)} <span className="text-sm font-normal text-zinc-400">/ day</span></p>
              <div className="grid grid-cols-2 gap-3 text-xs text-zinc-300">
                <div className="rounded-xl bg-zinc-950 p-3"><MapPin className="mb-1 h-4 w-4 text-red-500" /> {car.city}</div>
                <div className="rounded-xl bg-zinc-950 p-3"><Fuel className="mb-1 h-4 w-4 text-red-500" /> {car.fuel}</div>
              </div>
              <ul className="space-y-2 text-sm text-zinc-300">
                {car.specs.map((s) => (
                  <li key={s} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-red-500" /> {s}</li>
                ))}
              </ul>
              <Link to={`/russia/checkout?car=${car.id}`} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-red-600 py-3.5 text-sm font-semibold text-white hover:bg-red-500">
                Proceed to Booking Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function RussiaCategoriesPage() {
  useDocumentTitle("Car Categories", "Explore vehicle classes across Russia in RUB.", "russia", "Vektor Drive");

  return (
    <PageTransition>
      <section className="bg-zinc-950 py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-red-400">Fleet Classes</span>
          <h1 className="font-display mt-2 text-4xl font-bold">Car Categories</h1>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RUSSIA_CATEGORIES.filter((c) => c.id !== "All").map((cat) => (
              <div key={cat.id} className="flex flex-col justify-between rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                <div>
                  <Car className="h-7 w-7 text-red-500" />
                  <h2 className="font-display mt-4 text-2xl font-bold">{cat.name}</h2>
                  <p className="mt-2 text-sm text-zinc-400">{cat.desc}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                  <span className="font-mono text-sm font-bold text-white">From {formatRUB(cat.startingRub)}/day</span>
                  <Link to={`/russia/cars?category=${encodeURIComponent(cat.id)}`} className="text-xs font-semibold text-red-400 hover:underline">
                    Browse Class →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
