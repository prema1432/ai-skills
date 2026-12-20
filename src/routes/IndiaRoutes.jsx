import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { RegionShell } from "../components/layout/RegionShell.jsx";
import { INDIA_COOKIE_CONFIG } from "../data/india/cookies.js";
import { IndiaCataloguePage, IndiaProductDetailsPage } from "../pages/india/IndiaCataloguePages.jsx";
import { IndiaAboutPage, IndiaHomePage } from "../pages/india/IndiaHomeAndAbout.jsx";
import {
  IndiaContactPage,
  IndiaDistributorsPage,
  IndiaManufacturingPage,
  IndiaQualityPage,
  IndiaResearchPage,
} from "../pages/india/IndiaScienceAndPartnerPages.jsx";
import { regionById } from "../regions.js";

const INDIA_NAV = [
  { to: "/india/", label: "Home", end: true },
  { to: "/india/about", label: "About" },
  { to: "/india/catalogue", label: "Catalogue" },
  { to: "/india/product-details", label: "Product Details" },
  { to: "/india/research", label: "R&D" },
  { to: "/india/manufacturing", label: "Manufacturing" },
  { to: "/india/quality", label: "Quality" },
  { to: "/india/distributors", label: "Distributors" },
  { to: "/india/contact", label: "Contact" },
];

export function IndiaRoutes() {
  const location = useLocation();
  const region = regionById("india");
  const logoIcon = (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-sky-600 text-white shadow-md">
      <FlaskConical className="h-5 w-5" />
    </span>
  );

  return (
    <RegionShell
      region={region}
      navItems={INDIA_NAV}
      logoIcon={logoIcon}
      cookieConfig={INDIA_COOKIE_CONFIG}
      footerNote="WHO-GMP certified pharmaceutical manufacturing, Genome Valley R&D, and 2–8°C cold-chain distribution across India."
    >
      <Routes location={location} key={location.pathname}>
        <Route index element={<IndiaHomePage />} />
        <Route path="about" element={<IndiaAboutPage />} />
        <Route path="catalogue" element={<IndiaCataloguePage />} />
        <Route path="products" element={<IndiaCataloguePage />} />
        <Route path="products/:productId" element={<IndiaProductDetailsPage />} />
        <Route path="product-details" element={<IndiaProductDetailsPage />} />
        <Route path="research" element={<IndiaResearchPage />} />
        <Route path="manufacturing" element={<IndiaManufacturingPage />} />
        <Route path="quality" element={<IndiaQualityPage />} />
        <Route path="distributors" element={<IndiaDistributorsPage />} />
        <Route path="contact" element={<IndiaContactPage />} />
        <Route path="*" element={<Navigate to="/india/" replace />} />
      </Routes>
    </RegionShell>
  );
}
