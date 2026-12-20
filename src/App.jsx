import { Navigate, Route, Routes } from "react-router-dom";
import { ToastProvider } from "./components/common/ToastContext.jsx";
import { GlobalLandingPage } from "./pages/global/GlobalLandingPage.jsx";
import { detectRegion, regionHref } from "./regions.js";
import { IndiaRoutes } from "./routes/IndiaRoutes.jsx";
import { UsRoutes } from "./routes/UsRoutes.jsx";

function RootRedirect() {
  return <Navigate to={regionHref(detectRegion(), "/")} replace />;
}

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/global" element={<GlobalLandingPage />} />
        <Route path="/us/*" element={<UsRoutes />} />
        <Route path="/india/*" element={<IndiaRoutes />} />
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </ToastProvider>
  );
}
