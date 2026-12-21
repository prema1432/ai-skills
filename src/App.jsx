import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ToastProvider } from "./components/common/ToastContext.jsx";
import { GlobalLandingPage } from "./pages/global/GlobalLandingPage.jsx";
import { detectRegion, regionHref } from "./regions.js";
import { IndiaRoutes } from "./routes/IndiaRoutes.jsx";
import { UsRoutes } from "./routes/UsRoutes.jsx";

function RootRedirect() {
  return <Navigate to={regionHref(detectRegion(), "/")} replace />;
}

function LegacyRegionRedirect({ from, to }) {
  const { pathname } = useLocation();
  const tail = pathname.replace(new RegExp(`^/${from}`), "") || "/";
  return <Navigate to={regionHref(to, tail === "/" ? "/" : tail)} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/global" element={<GlobalLandingPage />} />
        <Route path="/en-us/*" element={<UsRoutes />} />
        <Route path="/en-in/*" element={<IndiaRoutes />} />
        <Route path="/us/*" element={<LegacyRegionRedirect from="us" to="us" />} />
        <Route path="/india/*" element={<LegacyRegionRedirect from="india" to="india" />} />
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </ToastProvider>
  );
}
