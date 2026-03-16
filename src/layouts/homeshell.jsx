import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Flex, Typography, Grid } from "antd";

const { Text, Title } = Typography;
const { useBreakpoint } = Grid;

/* ── MenuCard ─────────────────────────────────────────────── */
function MenuCard({ item, onClick }) {
  const screens = useBreakpoint();
  const iconSize = screens.md ? 64 : 52;
  const fontSize = screens.md ? 28 : 22;

  return (
    <Card
      hoverable
      onClick={onClick}
      style={{
        borderRadius: 16,
        textAlign: "center",
        height: "100%",
        border: "none",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        transition: "all 0.25s ease",
      }}
      styles={{ body: { padding: screens.md ? 24 : 16 } }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
      }}
    >
      <Flex vertical align="center" gap={12}>
        <Flex
          align="center"
          justify="center"
          style={{
            width: iconSize,
            height: iconSize,
            borderRadius: 16,
            background: item.color,
            fontSize,
            color: "#fff",
            boxShadow: `0 6px 20px ${item.color}55`,
          }}
        >
          {item.icon}
        </Flex>
        <Text
          style={{
            fontSize: screens.md ? 14 : 12,
            fontWeight: 600,
            color: "#333",
            letterSpacing: 0.2,
          }}
        >
          {item.label}
        </Text>
      </Flex>
    </Card>
  );
}

/* ── HomePageShell ────────────────────────────────────────── */
/* ── HomePageShell ────────────────────────────────────────── */
const HomePageShell = ({ title, subtitle, items, accentColor = "#f5b041", columns = 3 }) => {
  const screens = useBreakpoint();
  const navigate = useNavigate();

  return (
    <Flex
      vertical
      align="center"
      style={{
        background: "linear-gradient(135deg, #701a40 0%, #5a1430 100%)",
        padding: screens.md ? "48px 20px" : "28px 16px",
        minHeight: "calc(100dvh - 64px)",
      }}
    >
      {/* Heading */}
      <Flex
        vertical
        align="center"
        style={{ marginBottom: screens.md ? 48 : 28, textAlign: "center" }}
      >
        <Title level={2} style={{ color: "#ffffff", fontWeight: 300, margin: 0 }}>
          {title}
        </Title>
        <Text style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, marginTop: 8 }}>
          {subtitle}
        </Text>
      </Flex>

      {/* Configurable columns per row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: screens.md ? 20 : 12,
          width: "100%",
          maxWidth: columns === 2 ? 460 : 680,
        }}
      >
        {items.map((item) => (
          <MenuCard
            key={item.key}
            item={item}
            onClick={() => navigate(item.path)}
          />
        ))}
      </div>
    </Flex>
  );
};


export default HomePageShell;