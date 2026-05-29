import React, { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import PageLoader from "@views/PageLoader";
import { AuthProvider, useAuth } from "@views/AuthContext.jsx";

const Login = lazy(() => import("@views/Login"));
const TrackTicket = lazy(() => import("@views/TrackTicket")); /* ← public */
const ServiceRequest = lazy(() => import("@views/user/ServiceRequest.jsx"));

/* Manager */
const ManagerHome = lazy(() => import("@views/manager/ManagerHome"));
const AllCalls = lazy(() => import("@views/manager/AllCalls.jsx"));
const AddCall = lazy(() => import("@views/manager/AddCall.jsx"));
const AddTechnical = lazy(() => import("@views/manager/AddTechnical.jsx"));
const TechnicianList = lazy(() => import("@views/manager/TechnicianList.jsx"));
const CustomerList = lazy(() => import("@views/manager/CustomerList.jsx"));
const AddCustomer = lazy(() => import("@views/manager/AddCustomer"));
const Vendors = lazy(() => import("@views/manager/Vendors.jsx"));
// Bidding feature removed
const WarrantyClaims = lazy(() => import("@views/manager/WarrantyClaims.jsx"));
const Reports = lazy(() => import("@views/manager/ManagerReports.jsx"));
const Reminders = lazy(() => import("@views/manager/Reminders.jsx"));
const Enquiry = lazy(() => import("@views/manager/Enquiry.jsx"));
const Travel = lazy(() => import("@views/manager/Travel.jsx"));
const Inventory = lazy(() => import("@views/manager/Inventory.jsx"));
const Performance = lazy(() => import("@views/manager/Performance.jsx"));
const Expense = lazy(() => import("@views/manager/Expense.jsx"));
const Attendance = lazy(() => import("@views/manager/Attendance.jsx"));
const HrLeave = lazy(() => import("@views/manager/HrLeave.jsx"));
const Help = lazy(() => import("@views/manager/Help.jsx"));
const LearningTips = lazy(() => import("@views/manager/LearningTips.jsx"));
const Other = lazy(() => import("@views/manager/Other.jsx"));
const Settings = lazy(() => import("@views/manager/Settings.jsx"));
const Categories = lazy(() => import("@views/manager/Categories.jsx"));
const AuditLogs = lazy(() => import("@views/manager/AuditLogs.jsx"));

/* Technician */
const TechnicianHome = lazy(() => import("@views/technician/TechnicianHome"));
const TechAllCalls = lazy(() => import("@views/technician/TechAllCalls.jsx"));
const TechAddCall = lazy(() => import("@views/technician/TechAddCall.jsx"));
const TechReports = lazy(() => import("@views/technician/TechReports.jsx"));
const TechClosedCalls = lazy(
  () => import("@views/technician/TechClosedCalls.jsx"),
);
const TechCustomers = lazy(() => import("@views/technician/TechCustomers.jsx"));
const TechVendors = lazy(() => import("@views/technician/TechVendors.jsx"));
// Tech bidding wrapper removed
const TechWarrantyClaims = lazy(
  () => import("@views/technician/TechWarrantyClaims.jsx"),
);
const TechReminders = lazy(() => import("@views/technician/TechReminders.jsx"));
const TechEnquiry = lazy(() => import("@views/technician/TechEnquiry.jsx"));
const TechTravel = lazy(() => import("@views/technician/TechTravel.jsx"));
const TechInventory = lazy(() => import("@views/technician/TechInventory.jsx"));
const TechPerformance = lazy(
  () => import("@views/technician/TechPerformance.jsx"),
);
const TechExpense = lazy(() => import("@views/technician/TechExpense.jsx"));
const TechHrLeave = lazy(() => import("@views/technician/TechHrLeave.jsx"));
const TechHelp = lazy(() => import("@views/technician/TechHelp.jsx"));
const TechOther = lazy(() => import("@views/technician/TechOther.jsx"));
const TechSettings = lazy(() => import("@views/technician/TechSettings.jsx"));
const TechCategories = lazy(
  () => import("@views/technician/TechCategories.jsx"),
);
const TechAuditLogs = lazy(() => import("@views/technician/TechAuditLogs.jsx"));

import "./global.css";

function Protected({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  const home = `/${user.role}/home`;
  if (user.role !== role) return <Navigate to={home} replace />;
  return children;
}

function AppRoutes() {
  const { user, logout } = useAuth();
  const home = user ? `/${user.role}/home` : "/login";

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ── Public (no auth) ── */}
        <Route
          path="/login"
          element={user ? <Navigate to={home} replace /> : <Login />}
        />
        <Route path="/track-ticket" element={<TrackTicket />} />
        <Route path="/service-request" element={<ServiceRequest />} />
        <Route path="/" element={<Navigate to={home} replace />} />

        {/* ── Manager ── */}
        <Route
          path="/manager/home"
          element={
            <Protected role="manager">
              <ManagerHome onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/all-calls"
          element={
            <Protected role="manager">
              <AllCalls onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/add-call"
          element={
            <Protected role="manager">
              <AddCall onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/technicians"
          element={
            <Protected role="manager">
              <TechnicianList onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/add-technical"
          element={
            <Protected role="manager">
              <AddTechnical onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/customers"
          element={
            <Protected role="manager">
              <CustomerList onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/add-customer"
          element={
            <Protected role="manager">
              <AddCustomer onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/vendors"
          element={
            <Protected role="manager">
              <Vendors onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/warranty-claims"
          element={
            <Protected role="manager">
              <WarrantyClaims onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/reports"
          element={
            <Protected role="manager">
              <Reports onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/reminders"
          element={
            <Protected role="manager">
              <Reminders onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/enquiry"
          element={
            <Protected role="manager">
              <Enquiry onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/travel"
          element={
            <Protected role="manager">
              <Travel onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/inventory"
          element={
            <Protected role="manager">
              <Inventory onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/performance"
          element={
            <Protected role="manager">
              <Performance onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/expense"
          element={
            <Protected role="manager">
              <Expense onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/attendance"
          element={
            <Protected role="manager">
              <Attendance onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/hr-leave"
          element={
            <Protected role="manager">
              <HrLeave onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/help"
          element={
            <Protected role="manager">
              <Help onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/tips"
          element={
            <Protected role="manager">
              <LearningTips onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/other"
          element={
            <Protected role="manager">
              <Other onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/categories"
          element={
            <Protected role="manager">
              <Categories onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/audit-logs"
          element={
            <Protected role="manager">
              <AuditLogs onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/manager/settings"
          element={
            <Protected role="manager">
              <Settings onLogout={logout} />
            </Protected>
          }
        />

        {/* ── Technician ── */}
        <Route
          path="/technician/home"
          element={
            <Protected role="technician">
              <TechnicianHome onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/all-calls"
          element={
            <Protected role="technician">
              <TechAllCalls onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/add-call"
          element={
            <Protected role="technician">
              <TechAddCall onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/reports"
          element={
            <Protected role="technician">
              <TechReports onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/closed-calls"
          element={
            <Protected role="technician">
              <TechClosedCalls onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/reminders"
          element={
            <Protected role="technician">
              <TechReminders onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/customers"
          element={
            <Protected role="technician">
              <TechCustomers onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/vendors"
          element={
            <Protected role="technician">
              <TechVendors onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/enquiry"
          element={
            <Protected role="technician">
              <TechEnquiry onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/travel"
          element={
            <Protected role="technician">
              <TechTravel onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/inventory"
          element={
            <Protected role="technician">
              <TechInventory onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/performance"
          element={
            <Protected role="technician">
              <TechPerformance onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/attendance"
          element={
            <Protected role="technician">
              <Attendance onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/expense"
          element={
            <Protected role="technician">
              <TechExpense onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/hr-leave"
          element={
            <Protected role="technician">
              <TechHrLeave onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/help"
          element={
            <Protected role="technician">
              <TechHelp onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/other"
          element={
            <Protected role="technician">
              <TechOther onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/categories"
          element={
            <Protected role="technician">
              <TechCategories onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/audit-logs"
          element={
            <Protected role="technician">
              <TechAuditLogs onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/warranty-claims"
          element={
            <Protected role="technician">
              <TechWarrantyClaims onLogout={logout} />
            </Protected>
          }
        />
        <Route
          path="/technician/settings"
          element={
            <Protected role="technician">
              <TechSettings onLogout={logout} />
            </Protected>
          }
        />

        <Route path="*" element={<Navigate to={home} replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}
