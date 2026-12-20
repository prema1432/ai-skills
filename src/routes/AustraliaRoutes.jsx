import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { RegionShell } from "../components/layout/RegionShell.jsx";
import { AUSTRALIA_COOKIE_CONFIG } from "../data/australia/cookies.js";
import {
  AustraliaCourseDetailsPage,
  AustraliaCoursesPage,
  AustraliaHomePage,
} from "../pages/australia/AustraliaCoursePages.jsx";
import {
  AustraliaAuthAndContactPages,
  AustraliaDashboardPage,
  AustraliaInstructorsPage,
  AustraliaPathsPage,
} from "../pages/australia/AustraliaDashboardAndAuthPages.jsx";
import { regionById } from "../regions.js";

const AUSTRALIA_NAV = [
  { to: "/australia/", label: "Home", end: true },
  { to: "/australia/courses", label: "Courses" },
  { to: "/australia/course-details", label: "Course Details" },
  { to: "/australia/dashboard", label: "Dashboard" },
  { to: "/australia/instructors", label: "Instructors" },
  { to: "/australia/paths", label: "Learning Paths" },
  { to: "/australia/register", label: "Register" },
  { to: "/australia/login", label: "Login" },
  { to: "/australia/contact", label: "Support" },
];

export function AustraliaRoutes() {
  const location = useLocation();
  const region = regionById("australia");
  const logoIcon = (
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md">
      <GraduationCap className="h-5 w-5" />
    </span>
  );

  return (
    <RegionShell
      region={region}
      navItems={AUSTRALIA_NAV}
      logoIcon={logoIcon}
      cookieConfig={AUSTRALIA_COOKIE_CONFIG}
      footerNote="Modern Australian EdTech LMS delivering accredited cloud, FHIR digital health, and AI cohorts in AUD."
    >
      <Routes location={location} key={location.pathname}>
        <Route index element={<AustraliaHomePage />} />
        <Route path="courses" element={<AustraliaCoursesPage />} />
        <Route path="courses/:courseId" element={<AustraliaCourseDetailsPage />} />
        <Route path="course-details" element={<AustraliaCourseDetailsPage />} />
        <Route path="dashboard" element={<AustraliaDashboardPage />} />
        <Route path="instructors" element={<AustraliaInstructorsPage />} />
        <Route path="paths" element={<AustraliaPathsPage />} />
        <Route path="register" element={<AustraliaAuthAndContactPages mode="register" />} />
        <Route path="login" element={<AustraliaAuthAndContactPages mode="login" />} />
        <Route path="contact" element={<AustraliaAuthAndContactPages mode="contact" />} />
        <Route path="*" element={<Navigate to="/australia/" replace />} />
      </Routes>
    </RegionShell>
  );
}
