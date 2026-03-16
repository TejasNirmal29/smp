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
  ToolOutlined,
  LineChartOutlined,
  QuestionCircleOutlined,
  BulbOutlined,
  AppstoreOutlined,
  DollarOutlined,
  SolutionOutlined,
  LockOutlined,
  PoweroffOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

export default function ManagerHome({ onLogout }) {
  const cp = useCompanyPath();

  const ITEMS = [
    /* ── Core ── */
    { key:"add-call",    label:"Add Call",        icon:<PlusCircleOutlined/>, path:cp("/manager/add-call"),        color:"#be3455" },
    { key:"all-calls",   label:"All Calls",       icon:<PhoneOutlined/>,      path:cp("/manager/all-calls"),       color:"#2980b9" },
    { key:"technical",   label:"Technical",       icon:<TeamOutlined/>,       path:cp("/manager/technicians"),     color:"#16a085" },
    { key:"customer",    label:"Customer",        icon:<UserAddOutlined/>,    path:cp("/manager/customers"),       color:"#8e44ad" },
    { key:"reports",     label:"Reports",         icon:<BarChartOutlined/>,   path:cp("/manager/reports"),         color:"#d35400" },

    /* ── Operations ── */
    { key:"reminders",   label:"Reminders",       icon:<BellOutlined/>,       path:cp("/manager/reminders"),       color:"#c0392b" },
    { key:"enquiry",     label:"Enquiry",         icon:<FormOutlined/>,       path:cp("/manager/enquiry"),         color:"#1abc9c" },
    { key:"travel",      label:"Travel",          icon:<CarOutlined/>,        path:cp("/manager/travel"),          color:"#2471a3" },
    { key:"spare-parts", label:"Spare Parts",     icon:<ToolOutlined/>,       path:cp("/manager/spare-parts"),     color:"#7d6608" },
    { key:"performance", label:"Performance",     icon:<LineChartOutlined/>,  path:cp("/manager/performance"),     color:"#6c3483" },
    { key:"attendance",  label:"Attendance",      icon:<CalendarOutlined/>,   path:cp("/manager/attendance"),      color:"#0e6655" },

    /* ── Finance & HR ── */
    { key:"expense",     label:"Expense",         icon:<DollarOutlined/>,     path:cp("/manager/expense"),         color:"#117a65" },
    { key:"hr-leave",    label:"HR & Leave",      icon:<SolutionOutlined/>,   path:cp("/manager/hr-leave"),        color:"#1a5276" },

    /* ── Support ── */
    { key:"help",        label:"Help",            icon:<QuestionCircleOutlined/>,path:cp("/manager/help"),         color:"#5d6d7e" },
    { key:"tips",        label:"Learning Tips",   icon:<BulbOutlined/>,       path:cp("/manager/tips"),            color:"#b7950b" },
    { key:"other",       label:"Other",           icon:<AppstoreOutlined/>,   path:cp("/manager/other"),           color:"#616a6b" },

    /* ── Account ── */
    { key:"change-pass", label:"Change Password", icon:<LockOutlined/>,       path:cp("/manager/change-password"), color:"#784212" },
    { key:"end-day",     label:"End Your Day",    icon:<PoweroffOutlined/>,   path:"__logout__",                   color:"#922b21" },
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