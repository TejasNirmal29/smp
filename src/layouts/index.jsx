import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Layout,
  Flex,
  Typography,
  Avatar,
  Button,
  Drawer,
  Grid,
  Menu,
  Dropdown,
} from "antd";
import {
  PhoneOutlined,
  PlusCircleOutlined,
  UserAddOutlined,
  BarChartOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuOutlined,
  HomeOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { useAuth } from "@views/AuthContext.jsx";

const { Header, Content } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const BRAND = "#701a40";
const DARK = "#5a1430";
const GOLD = "#f5b041";

const NAV_CONFIG = {
  manager: {
    label: "Manager",
    home: "/manager/home",
    items: [
      { key: "/manager/home", label: "Home", icon: <HomeOutlined /> },
      {
        key: "/manager/add-call",
        label: "Add Call",
        icon: <PlusCircleOutlined />,
      },
      {
        key: "/manager/all-calls",
        label: "All Calls",
        icon: <PhoneOutlined />,
      },
      {
        key: "/manager/technicians",
        label: "Technicians",
        icon: <TeamOutlined />,
      },
      {
        key: "/manager/customers",
        label: "Customers",
        icon: <UserAddOutlined />,
      },
      { key: "/manager/reports", label: "Reports", icon: <BarChartOutlined /> },
    ],
  },
  technician: {
    label: "Technician",
    home: "/technician/home",
    items: [
      { key: "/technician/home", label: "Home", icon: <HomeOutlined /> },
      {
        key: "/technician/all-calls",
        label: "All Calls",
        icon: <PhoneOutlined />,
      },
      {
        key: "/technician/add-call",
        label: "Add Call",
        icon: <PlusCircleOutlined />,
      },
      {
        key: "/technician/reports",
        label: "Reports",
        icon: <BarChartOutlined />,
      },
    ],
  },
};

function getRole(pathname) {
  if (pathname.includes("/technician/")) return "technician";
  return "manager";
}

/* Derive initials from a name string */
function initials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("");
}

export default function AppLayout({ children, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();
  const [open, setOpen] = useState(false);

  const { user, logout } = useAuth();

  const role = getRole(location.pathname);
  const config = NAV_CONFIG[role] || NAV_CONFIG.manager;

  const doLogout = () => {
    if (onLogout) onLogout();
    logout();
    navigate("/login", { replace: true });
  };

  /* Display name — from auth context, fallback to role label */
  const displayName = user?.name || config.label;
  const displayRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : config.label;
  const avatarText = initials(displayName) || displayRole[0];

  const userDropdown = {
    items: [
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Logout",
        danger: true,
      },
    ],
    onClick: ({ key }) => {
      if (key === "logout") doLogout();
    },
  };

  return (
    <Layout style={{ minHeight: "100dvh", background: "#fefefe" }}>
      {/* ── Header ── */}
      <Header
        style={{
          background: `linear-gradient(90deg, ${BRAND} 0%, ${DARK} 100%)`,
          padding: screens.md ? "0 32px" : "0 16px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "fixed",
          top: 0,
          zIndex: 100,
          width: "100%",
          boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
        }}
      >
        {/* Brand */}
        <Flex
          align="center"
          gap={10}
          style={{ cursor: "pointer", flexShrink: 0 }}
          onClick={() => navigate(config.home)}
        >
          <Flex
            align="center"
            justify="center"
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: GOLD,
              fontWeight: 800,
              fontSize: 18,
              color: BRAND,
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            I
          </Flex>
          <Flex vertical gap={0}>
            <Text
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 15,
                lineHeight: 1.2,
              }}
            >
              Iravya
            </Text>
            <Text
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 10,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              {displayRole}
            </Text>
          </Flex>
        </Flex>

        {/* Right — user info + avatar dropdown + mobile burger */}
        <Flex align="center" gap={10} style={{ flexShrink: 0 }}>
          {/* Name + role pill — hidden on very small screens */}
          {screens.sm && (
            <Flex vertical align="flex-end" gap={0}>
              <Text
                style={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 13,
                  lineHeight: 1.2,
                }}
              >
                {displayName}
              </Text>
              <Text
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontSize: 10,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {displayRole}
              </Text>
            </Flex>
          )}

          <Dropdown
            menu={userDropdown}
            placement="bottomRight"
            trigger={["click"]}
            overlayStyle={{ minWidth: 160 }}
          >
            <Flex align="center" style={{ cursor: "pointer" }}>
              <Avatar
                size={36}
                style={{
                  background: role === "manager" ? GOLD : "#4fc3f7",
                  color: role === "manager" ? BRAND : "#01579b",
                  fontWeight: 700,
                  fontSize: 13,
                  border: `2px solid rgba(255,255,255,0.3)`,
                }}
              >
                {avatarText}
              </Avatar>
            </Flex>
          </Dropdown>

          {!screens.lg && (
            <Button
              type="text"
              icon={<MenuOutlined style={{ fontSize: 18, color: "#fff" }} />}
              onClick={() => setOpen(true)}
            />
          )}
        </Flex>
      </Header>

      {/* ── Content ── */}
      <Content
        style={{
          paddingTop: 64,
          minHeight: "calc(100dvh - 64px)",
          background: "#fefefe",
        }}
      >
        {children}
      </Content>

      {/* ── Mobile drawer ── */}
      <Drawer
        title={
          <Flex align="center" gap={10}>
            <Avatar
              size={36}
              style={{
                background: role === "manager" ? GOLD : "#4fc3f7",
                color: role === "manager" ? BRAND : "#01579b",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {avatarText}
            </Avatar>
            <Flex vertical gap={0}>
              <Text
                style={{
                  fontWeight: 700,
                  color: BRAND,
                  fontSize: 14,
                  lineHeight: 1.2,
                }}
              >
                {displayName}
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  color: "#999",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                {displayRole}
              </Text>
            </Flex>
          </Flex>
        }
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        width={240}
        styles={{
          body: { padding: 0, display: "flex", flexDirection: "column" },
        }}
      >
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={({ key }) => {
            navigate(key);
            setOpen(false);
          }}
          items={config.items}
          style={{ borderRight: "none", paddingTop: 8, flex: 1 }}
        />
        <Flex style={{ padding: 16, borderTop: "1px solid #f0f0f0" }}>
          <Button
            block
            danger
            icon={<LogoutOutlined />}
            onClick={() => {
              doLogout();
              setOpen(false);
            }}
            style={{ borderRadius: 8, fontWeight: 600 }}
          >
            Logout
          </Button>
        </Flex>
      </Drawer>
    </Layout>
  );
}
