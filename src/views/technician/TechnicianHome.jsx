import React from "react";
import AppLayout from "@layouts/index";
import HomePageShell from "@layouts/homeshell.jsx";
import {
  PhoneOutlined,
  PlusCircleOutlined,
  BarChartOutlined,
  CloseCircleOutlined,
  BellOutlined,
  FormOutlined,
  CarOutlined,
  ToolOutlined,
  LineChartOutlined,
  QuestionCircleOutlined,
  BulbOutlined,
  AppstoreOutlined,
  DollarOutlined,
  SolutionOutlined,
  LockOutlined,
  PoweroffOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

export default function TechnicianHome({ onLogout }) {
  const cp = useCompanyPath();

  const ITEMS = [
    /* ── Core ── */
    {
      key: "add-call",
      label: "Add Call",
      icon: <PlusCircleOutlined />,
      path: cp("/technician/add-call"),
      color: "#00897b",
    },
    {
      key: "all-calls",
      label: "All Calls",
      icon: <PhoneOutlined />,
      path: cp("/technician/all-calls"),
      color: "#0277bd",
    },
    {
      key: "closed-calls",
      label: "Closed Calls",
      icon: <CloseCircleOutlined />,
      path: cp("/technician/closed-calls"),
      color: "#c62828",
    },

    /* ── Operations ── */
    {
      key: "reminders",
      label: "Reminders",
      icon: <BellOutlined />,
      path: cp("/technician/reminders"),
      color: "#c0392b",
    },
    {
      key: "enquiry",
      label: "Enquiry",
      icon: <FormOutlined />,
      path: cp("/technician/enquiry"),
      color: "#1abc9c",
    },
    {
      key: "travel",
      label: "Travel",
      icon: <CarOutlined />,
      path: cp("/technician/travel"),
      color: "#2471a3",
    },
    {
      key: "inventory",
      label: "Inventory",
      icon: <ToolOutlined />,
      path: cp("/technician/inventory"),
      color: "#7d6608",
    },
    {
      key: "performance",
      label: "Performance",
      icon: <LineChartOutlined />,
      path: cp("/technician/performance"),
      color: "#6c3483",
    },

    /* ── Finance & HR ── */
    {
      key: "expense",
      label: "Expense",
      icon: <DollarOutlined />,
      path: cp("/technician/expense"),
      color: "#117a65",
    },
    {
      key: "hr-leave",
      label: "HR & Leave",
      icon: <SolutionOutlined />,
      path: cp("/technician/hr-leave"),
      color: "#1a5276",
    },

    /* ── Support ── */
    {
      key: "help",
      label: "Help",
      icon: <QuestionCircleOutlined />,
      path: cp("/technician/help"),
      color: "#5d6d7e",
    },

   

    /* ── Account ── */
    {
      key: "change-pass",
      label: "Change Password",
      icon: <LockOutlined />,
      path: cp("/technician/change-password"),
      color: "#784212",
    },
    {
      key: "end-day",
      label: "End Your Day",
      icon: <PoweroffOutlined />,
      path: "__logout__",
      color: "#922b21",
    },
  ];

  return (
    <AppLayout>
      <HomePageShell
        title="Welcome Back, Technician"
        subtitle="Manage your calls and tasks"
        items={ITEMS}
        accentColor="#4fc3f7"
        onLogout={onLogout}
        columns={4}
      />
    </AppLayout>
  );
}
