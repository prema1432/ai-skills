import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Building2 } from "lucide-react";
import { RegionShell } from "../components/layout/RegionShell.jsx";
import { CANADA_COOKIE_CONFIG } from "../data/canada/cookies.js";
import {
  CanadaAgentProfilePage,
  CanadaAgentsPage,
  CanadaComparePage,
  CanadaContactPage,
} from "../pages/canada/CanadaDirectoryAndComparePages.jsx";
import {
  CanadaHomePage,
  CanadaListingsPage,
  CanadaPropertyDetailsPage,
} from "../pages/canada/CanadaPropertyPages.jsx";
import { regionById } from "../regions.js";

const CANADA_NAV = [
  { to: "/canada/", label: "Home", end: true },
  { to: "/canada/listings", label: "Listings" },
  { to: "/canada/property-details", label: "Property Details" },
  { to: "/canada/residential", label: "Residential" },
  { to: "/canada/commercial", label: "Commercial" },
  { to: "/canada/agents", label: "Agents" },
  { to: "/canada/agent-profiles", label: "Agent Profiles" },
  { to: "/canada/compare", label: "Compare" },
  { to: "/canada/contact", label: "Schedule Visit" },
];

export function CanadaRoutes() {
  const location = useLocation();
  const region = regionById("canada");
  const logoIcon = (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-amber-300 shadow-md ring-1 ring-amber-400/30">
      <Building2 className="h-5 w-5" />
    </span>
  );

  return (
    <RegionShell
      region={region}
      navItems={CANADA_NAV}
      logoIcon={logoIcon}
      cookieConfig={CANADA_COOKIE_CONFIG}
      footerNote="Luxury residential estates and Class AAA commercial advisory across Toronto, Vancouver, Montreal, and Calgary in CAD."
    >
      <Routes location={location} key={location.pathname}>
        <Route index element={<CanadaHomePage />} />
        <Route path="listings" element={<CanadaListingsPage />} />
        <Route path="properties/:propertyId" element={<CanadaPropertyDetailsPage />} />
        <Route path="property-details" element={<CanadaPropertyDetailsPage />} />
        <Route path="residential" element={<CanadaListingsPage fixedType="Residential" />} />
        <Route path="commercial" element={<CanadaListingsPage fixedType="Commercial" />} />
        <Route path="agents" element={<CanadaAgentsPage />} />
        <Route path="agents/:agentId" element={<CanadaAgentProfilePage />} />
        <Route path="agent-profiles" element={<CanadaAgentProfilePage />} />
        <Route path="compare" element={<CanadaComparePage />} />
        <Route path="contact" element={<CanadaContactPage />} />
        <Route path="*" element={<Navigate to="/canada/" replace />} />
      </Routes>
    </RegionShell>
  );
}
