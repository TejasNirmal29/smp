import React from "react";
import AppLayout from "@layouts/index";
import HomePageShell from "@layouts/homeshell.jsx";
import {
  PlusCircleOutlined,
  PhoneOutlined,
  TeamOutlined,
  UserAddOutlined,
  BarChartOutlined,
  BellOutlined,
  FormOutlined,
  CarOutlined,
  InboxOutlined,
  LineChartOutlined,
  QuestionCircleOutlined,
  DollarOutlined,
  SolutionOutlined,
  CalendarOutlined,
  SettingOutlined,
  TagsOutlined,
  FileSearchOutlined,
  ShopOutlined,
  ShoppingOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

export default function ManagerHome({ onLogout }) {
  const cp = useCompanyPath();

  const ITEMS = [
    /* ── Core ── */
    {
      key: "add-call",
      label: "Add Call",
      icon: <PlusCircleOutlined />,
      path: cp("/manager/add-call"),
      color: "#be3455",
    },
    {
      key: "all-calls",
      label: "All Calls",
      icon: <PhoneOutlined />,
      path: cp("/manager/all-calls"),
      color: "#2980b9",
    },
    {
      key: "technical",
      label: "Technician",
      icon: <TeamOutlined />,
      path: cp("/manager/technicians"),
      color: "#16a085",
    },
    {
      key: "customer",
      label: "Customer",
      icon: <UserAddOutlined />,
      path: cp("/manager/customers"),
      color: "#8e44ad",
    },
    {
      key: "vendor",
      label: "Vendor",
      icon: <ShopOutlined />,
      path: cp("/manager/vendors"),
      color: "#2e86c1",
    },
    {
      key: "warranty",
      label: "Warranty",
      icon: <SafetyCertificateOutlined />,
      path: cp("/manager/warranty-claims"),
      color: "#16a085",
    },
    {
      key: "reports",
      label: "Reports",
      icon: <BarChartOutlined />,
      path: cp("/manager/reports"),
      color: "#d35400",
    },

    /* ── Operations ── */
    {
      key: "reminders",
      label: "Reminders",
      icon: <BellOutlined />,
      path: cp("/manager/reminders"),
      color: "#c0392b",
    },
    {
      key: "enquiry",
      label: "Sales Enquiry",
      icon: <FormOutlined />,
      path: cp("/manager/enquiry"),
      color: "#1abc9c",
    },
    {
      key: "travel",
      label: "Travel",
      icon: <CarOutlined />,
      path: cp("/manager/travel"),
      color: "#2471a3",
    },
    {
      key: "inventory",
      label: "Inventory",
      icon: <InboxOutlined />,
      path: cp("/manager/inventory"),
      color: "#7d6608",
    },
    {
      key: "performance",
      label: "Performance",
      icon: <LineChartOutlined />,
      path: cp("/manager/performance"),
      color: "#6c3483",
    },
    {
      key: "attendance",
      label: "Attendance",
      icon: <CalendarOutlined />,
      path: cp("/manager/attendance"),
      color: "#0e6655",
    },

    /* ── Finance & HR ── */
    {
      key: "expense",
      label: "Expense",
      icon: <DollarOutlined />,
      path: cp("/manager/expense"),
      color: "#117a65",
    },
    {
      key: "hr-leave",
      label: "HR & Leave",
      icon: <SolutionOutlined />,
      path: cp("/manager/hr-leave"),
      color: "#1a5276",
    },

    /* ── Support ── */
    {
      key: "help",
      label: "Help & Tips",
      icon: <QuestionCircleOutlined />,
      path: cp("/manager/help"),
      color: "#5d6d7e",
    },
    {
      key: "categories",
      label: "Categories",
      icon: <TagsOutlined />,
      path: cp("/manager/categories"),
      color: "#7d3c98",
    },
    {
      key: "audit",
      label: "Audit Logs",
      icon: <FileSearchOutlined />,
      path: cp("/manager/audit-logs"),
      color: "#1f618d",
    },

    /* ── Account ── */
    {
      key: "settings",
      label: "Settings",
      icon: <SettingOutlined />,
      path: cp("/manager/settings"),
      color: "#784212",
    },
  ];

  return (
    <AppLayout>
      <HomePageShell
        title="Welcome Back, Manager"
        subtitle="What would you like to do today?"
        items={ITEMS}
        accentColor="#f5b041"
        onLogout={onLogout}
        columns={4}
      />
    </AppLayout>
  );
}
