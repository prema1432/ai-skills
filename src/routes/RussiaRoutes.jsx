import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CarFront } from "lucide-react";
import { RegionShell } from "../components/layout/RegionShell.jsx";
import { RUSSIA_COOKIE_CONFIG } from "../data/russia/cookies.js";
import {
  RussiaAccountAndContactPages,
  RussiaCheckoutPage,
  RussiaConfirmationPage,
} from "../pages/russia/RussiaBookingAndAccountPages.jsx";
import {
  RussiaCarDetailsPage,
  RussiaCarsPage,
  RussiaCategoriesPage,
  RussiaHomePage,
} from "../pages/russia/RussiaFleetPages.jsx";
import { regionById } from "../regions.js";

const RUSSIA_NAV = [
  { to: "/russia/", label: "Home", end: true },
  { to: "/russia/cars", label: "Available Cars" },
  { to: "/russia/car-details", label: "Car Details" },
  { to: "/russia/categories", label: "Categories" },
  { to: "/russia/checkout", label: "Checkout" },
  { to: "/russia/confirmation", label: "Confirmation" },
  { to: "/russia/register", label: "Register" },
  { to: "/russia/login", label: "Login" },
  { to: "/russia/contact", label: "Support" },
];

export function RussiaRoutes() {
  const location = useLocation();
  const region = regionById("russia");
  const logoIcon = (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-white shadow-md">
      <CarFront className="h-5 w-5" />
    </span>
  );

  return (
    <RegionShell
      region={region}
      navItems={RUSSIA_NAV}
      logoIcon={logoIcon}
      cookieConfig={RUSSIA_COOKIE_CONFIG}
      footerNote="Premium winter-ready car rentals and executive airport transfers across Moscow, Saint Petersburg, Sochi, and Kazan in RUB."
    >
      <Routes location={location} key={location.pathname}>
        <Route index element={<RussiaHomePage />} />
        <Route path="cars" element={<RussiaCarsPage />} />
        <Route path="cars/:carId" element={<RussiaCarDetailsPage />} />
        <Route path="car-details" element={<RussiaCarDetailsPage />} />
        <Route path="categories" element={<RussiaCategoriesPage />} />
        <Route path="checkout" element={<RussiaCheckoutPage />} />
        <Route path="confirmation" element={<RussiaConfirmationPage />} />
        <Route path="register" element={<RussiaAccountAndContactPages mode="register" />} />
        <Route path="login" element={<RussiaAccountAndContactPages mode="login" />} />
        <Route path="contact" element={<RussiaAccountAndContactPages mode="contact" />} />
        <Route path="*" element={<Navigate to="/russia/" replace />} />
      </Routes>
    </RegionShell>
  );
}
