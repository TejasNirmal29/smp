import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import PageLoader from "@views/PageLoader";
import { AuthProvider, useAuth } from "@views/AuthContext.jsx";

const Login            = lazy(() => import("@views/Login"));
const TrackTicket      = lazy(() => import("@views/TrackTicket"));        /* ← public */
const ServiceRequest   = lazy(() => import("@views/user/ServiceRequest.jsx"));

/* Manager */
const ManagerHome      = lazy(() => import("@views/manager/ManagerHome"));
const AllCalls         = lazy(() => import("@views/manager/AllCalls.jsx"));
const AddCall          = lazy(() => import("@views/manager/AddCall.jsx"));
const AddTechnical     = lazy(() => import("@views/manager/AddTechnical.jsx"));
const TechnicianList   = lazy(() => import("@views/manager/TechnicianList.jsx"));
const CustomerList     = lazy(() => import("@views/manager/CustomerList.jsx"));
const AddCustomer      = lazy(() => import("@views/manager/AddCustomer"));
const Reports          = lazy(() => import("@views/manager/ManagerReports.jsx"));
const Reminders        = lazy(() => import("@views/manager/Reminders.jsx"));
const Enquiry          = lazy(() => import("@views/manager/Enquiry.jsx"));
const Travel           = lazy(() => import("@views/manager/Travel.jsx"));
const SpareParts       = lazy(() => import("@views/manager/SpareParts.jsx"));
const Performance      = lazy(() => import("@views/manager/Performance.jsx"));
const Expense          = lazy(() => import("@views/manager/Expense.jsx"));
const Attendance       = lazy(() => import("@views/manager/Attendance.jsx"));
const HrLeave          = lazy(() => import("@views/manager/HrLeave.jsx"));
const Help             = lazy(() => import("@views/manager/Help.jsx"));
const LearningTips     = lazy(() => import("@views/manager/LearningTips.jsx"));
const Other            = lazy(() => import("@views/manager/Other.jsx"));
const ChangePassword   = lazy(() => import("@views/manager/ChangePassword.jsx"));

/* Technician */
const TechnicianHome   = lazy(() => import("@views/technician/TechnicianHome"));
const TechAllCalls     = lazy(() => import("@views/technician/TechAllCalls.jsx"));
const TechAddCall      = lazy(() => import("@views/technician/TechAddCall.jsx"));
const TechReports      = lazy(() => import("@views/technician/TechReports.jsx"));
const TechClosedCalls  = lazy(() => import("@views/technician/TechClosedCalls.jsx"));
const TechReminders    = lazy(() => import("@views/technician/TechReminders.jsx"));
const TechEnquiry      = lazy(() => import("@views/technician/TechEnquiry.jsx"));
const TechTravel       = lazy(() => import("@views/technician/TechTravel.jsx"));
const TechSpareParts   = lazy(() => import("@views/technician/TechSpareParts.jsx"));
const TechPerformance  = lazy(() => import("@views/technician/TechPerformance.jsx"));
const TechExpense      = lazy(() => import("@views/technician/TechExpense.jsx"));
const TechHrLeave      = lazy(() => import("@views/technician/TechHrLeave.jsx"));
const TechHelp         = lazy(() => import("@views/technician/TechHelp.jsx"));
const TechOther        = lazy(() => import("@views/technician/TechOther.jsx"));
const TechChangePass   = lazy(() => import("@views/technician/TechChangePassword.jsx"));

import "./global.css";

function Protected({ role, children }) {
  const { user } = useAuth();
  const { company } = useParams();
  if (!user) return <Navigate to="/login" replace />;
  const home = `/${user.companySlug}/${user.role}/home`;
  if (user.role !== role)           return <Navigate to={home} replace />;
  if (company !== user.companySlug) return <Navigate to={home} replace />;
  return children;
}

function AppRoutes() {
  const { user, logout } = useAuth();
  const home = user ? `/${user.companySlug}/${user.role}/home` : "/login";

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        {/* ── Public (no auth) ── */}
        <Route path="/login"                      element={user ? <Navigate to={home} replace /> : <Login />} />
        <Route path="/track-ticket"               element={<TrackTicket />} />
        <Route path="/:company/service-request"   element={<ServiceRequest />} />
        <Route path="/"                           element={<Navigate to={home} replace />} />

        {/* ── Manager ── */}
        <Route path="/:company/manager/home"            element={<Protected role="manager"><ManagerHome    onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/all-calls"       element={<Protected role="manager"><AllCalls       onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/add-call"        element={<Protected role="manager"><AddCall        onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/technicians"     element={<Protected role="manager"><TechnicianList onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/add-technical"   element={<Protected role="manager"><AddTechnical   onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/customers"       element={<Protected role="manager"><CustomerList   onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/add-customer"    element={<Protected role="manager"><AddCustomer    onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/reports"         element={<Protected role="manager"><Reports        onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/reminders"       element={<Protected role="manager"><Reminders      onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/enquiry"         element={<Protected role="manager"><Enquiry        onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/travel"          element={<Protected role="manager"><Travel         onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/spare-parts"     element={<Protected role="manager"><SpareParts     onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/performance"     element={<Protected role="manager"><Performance    onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/expense"         element={<Protected role="manager"><Expense        onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/attendance"      element={<Protected role="manager"><Attendance     onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/hr-leave"        element={<Protected role="manager"><HrLeave        onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/help"            element={<Protected role="manager"><Help           onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/tips"            element={<Protected role="manager"><LearningTips   onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/other"           element={<Protected role="manager"><Other          onLogout={logout}/></Protected>} />
        <Route path="/:company/manager/change-password" element={<Protected role="manager"><ChangePassword onLogout={logout}/></Protected>} />

        {/* ── Technician ── */}
        <Route path="/:company/technician/home"            element={<Protected role="technician"><TechnicianHome  onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/all-calls"       element={<Protected role="technician"><TechAllCalls    onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/add-call"        element={<Protected role="technician"><TechAddCall     onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/reports"         element={<Protected role="technician"><TechReports     onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/closed-calls"    element={<Protected role="technician"><TechClosedCalls onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/reminders"       element={<Protected role="technician"><TechReminders   onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/enquiry"         element={<Protected role="technician"><TechEnquiry     onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/travel"          element={<Protected role="technician"><TechTravel      onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/spare-parts"     element={<Protected role="technician"><TechSpareParts  onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/performance"     element={<Protected role="technician"><TechPerformance onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/attendance"      element={<Protected role="technician"><Attendance      onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/expense"         element={<Protected role="technician"><TechExpense     onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/hr-leave"        element={<Protected role="technician"><TechHrLeave     onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/help"            element={<Protected role="technician"><TechHelp        onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/other"           element={<Protected role="technician"><TechOther       onLogout={logout}/></Protected>} />
        <Route path="/:company/technician/change-password" element={<Protected role="technician"><TechChangePass  onLogout={logout}/></Protected>} />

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