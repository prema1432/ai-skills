import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { RegionShell } from "../components/layout/RegionShell.jsx";
import { US_COOKIE_CONFIG } from "../data/us/cookies.js";
import { UsAboutPage, UsDepartmentsPage, UsServicesPage } from "../pages/us/UsAboutDepartmentsServices.jsx";
import { UsDoctorProfilePage, UsDoctorsPage } from "../pages/us/UsDoctorsPages.jsx";
import { UsAppointmentsPage, UsContactPage, UsRegisterPage } from "../pages/us/UsFormsPages.jsx";
import { UsHomePage } from "../pages/us/UsHomePage.jsx";
import { regionById } from "../regions.js";

const US_NAV = [
  { to: "/us/", label: "Home", end: true },
  { to: "/us/about", label: "About" },
  { to: "/us/departments", label: "Departments" },
  { to: "/us/doctors", label: "Doctors" },
  { to: "/us/doctor-profiles", label: "Profiles" },
  { to: "/us/services", label: "Services" },
  { to: "/us/appointments", label: "Appointments" },
  { to: "/us/register", label: "Register" },
  { to: "/us/contact", label: "Contact" },
];

export function UsRoutes() {
  const location = useLocation();
  const region = regionById("us");
  const logoIcon = (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-500 text-white shadow-md">
      <HeartPulse className="h-5 w-5" />
    </span>
  );

  return (
    <RegionShell
      region={region}
      navItems={US_NAV}
      logoIcon={logoIcon}
      cookieConfig={US_COOKIE_CONFIG}
      footerNote="Level I Trauma & Academic Medical Center serving Boston, MA and Chicago, IL with transparent USD billing."
    >
      <Routes location={location} key={location.pathname}>
        <Route index element={<UsHomePage />} />
        <Route path="about" element={<UsAboutPage />} />
        <Route path="departments" element={<UsDepartmentsPage />} />
        <Route path="doctors" element={<UsDoctorsPage />} />
        <Route path="doctors/:doctorId" element={<UsDoctorProfilePage />} />
        <Route path="doctor-profiles" element={<UsDoctorProfilePage />} />
        <Route path="services" element={<UsServicesPage />} />
        <Route path="appointments" element={<UsAppointmentsPage />} />
        <Route path="register" element={<UsRegisterPage />} />
        <Route path="contact" element={<UsContactPage />} />
        <Route path="*" element={<Navigate to="/us/" replace />} />
      </Routes>
    </RegionShell>
  );
}
