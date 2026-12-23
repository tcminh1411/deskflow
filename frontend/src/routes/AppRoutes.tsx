import { Navigate, Route, Routes } from "react-router";
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import NotFoundPage from "@/pages/errors/NotFoundPage";
import ComponentPreviewPage from "@/pages/dev/ComponentPreviewPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/dashboard" element={<DashboardPage />} />

      {import.meta.env.DEV && (
        <Route path="/dev/components" element={<ComponentPreviewPage />} />
      )}

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
