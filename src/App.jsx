import { lazy, Suspense } from "react";
import MainLayout from "./layouts/MainLayout";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/dashboards/Dashboard"));
const DashboardCRM = lazy(() => import("./pages/dashboards/DashboardCRM"));
const DashboardEcommerce = lazy(() => import("./pages/dashboards/DashboardEcommerce"));
const Users = lazy(() => import("./pages/workspace/Users"));
const Settings = lazy(() => import("./pages/settings/Settings"));
const Invoice = lazy(() => import("./pages/business/Invoice"));
const Profile = lazy(() => import("./pages/settings/Profile"));
const Billing = lazy(() => import("./pages/business/Billing"));
const Plans = lazy(() => import("./pages/business/Plans"));
const Reports = lazy(() => import("./pages/business/Reports"));
const Analytics = lazy(() => import("./pages/business/Analytics"));
const FormLayouts = lazy(() => import("./pages/forms/FormLayouts"));
const TableAdvanced = lazy(() => import("./pages/forms/TableAdvanced"));
const Teams = lazy(() => import("./pages/workspace/Teams"));
const Roles = lazy(() => import("./pages/workspace/Roles"));
const Integrations = lazy(() => import("./pages/workspace/Integrations"));
const HelpCenter = lazy(() => import("./pages/support/HelpCenter"));
const Error500 = lazy(() => import("./pages/support/Error500"));
const SignIn = lazy(() => import("./pages/auth/SignIn"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));
const Kanban = lazy(() => import("./pages/workspace/Kanban"));
const Calendar = lazy(() => import("./pages/workspace/Calendar"));
const NotFound = lazy(() => import("./pages/support/NotFound"));

function App() {
  return (
    <MainLayout>
      <Suspense fallback={<div className="soft-panel theme-rounded p-6 text-slate-600 dark:text-slate-300">Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard/crm" element={<DashboardCRM />} />
          <Route path="/dashboard/ecommerce" element={<DashboardEcommerce />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/forms/layouts" element={<FormLayouts />} />
          <Route path="/tables/advanced" element={<TableAdvanced />} />
          <Route path="/support/help-center" element={<HelpCenter />} />
          <Route path="/error/500" element={<Error500 />} />
          <Route path="/kanban" element={<Kanban />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/auth/sign-in" element={<SignIn />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}

export default App;