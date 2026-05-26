import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Flex, Typography, Grid } from "antd";

const { Text } = Typography;
const { useBreakpoint } = Grid;

const BRAND = "#701a40";
const GOLD = "#f5b041";

export default function HomePageShell({ items = [], ...rest }) {
  const screens = useBreakpoint();
  const navigate = useNavigate();

  const count = items.length;
  const columns = rest.columns ?? (screens.xl ? 3 : screens.md ? 2 : 2);
  const maxWidth = screens.md
    ? columns === 1
      ? 260
      : columns === 2
        ? 540
        : 860
    : 520;
  const mobileColumns = screens.md ? columns : 2;

  return (
    <Flex
      vertical
      align="center"
      justify="center"
      style={{
        background: `radial-gradient(
        circle at 50% 0%,
        #701a40 0%,
        #2d0a1a 100%
      )`,

        minHeight: "calc(100dvh - 64px)",
        padding: screens.md ? "32px 20px" : "20px 12px 28px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.max(1, Math.min(mobileColumns, count || 1))}, minmax(0, 1fr))`,
          gap: screens.md ? 28 : screens.sm ? 16 : 12,
          width: "100%",
          maxWidth,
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

      <Text
        style={{
          position: screens.md ? "absolute" : "static",
          right: screens.md ? 24 : 16,
          bottom: screens.md ? 18 : 0,
          marginTop: screens.md ? 0 : 18,
          color: "#a6a6a6",
          fontSize: 11,
        }}
      >
        Powered by <span style={{ color: GOLD, fontWeight: 600 }}>Iravya</span>
      </Text>
    </Flex>
  );
}

function MenuCard({ item, onClick }) {
  const screens = useBreakpoint();
  const iconSize = screens.md ? 60 : screens.sm ? 56 : 52;

  return (
    <Card
      hoverable
      onClick={onClick}
      style={{
        borderRadius: 20,
        border: "none",
        background: "#fff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
        textAlign: "center",
        height: "100%",
      }}
      styles={{
        body: {
          padding: screens.md
            ? "32px 24px"
            : screens.sm
              ? "26px 18px"
              : "22px 14px",
          height: "100%",
          boxSizing: "border-box",
        },
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
      }}
    >
      <Flex
        vertical
        align="center"
        justify="center"
        gap={12}
        style={{ height: "100%" }}
      >
        <Flex
          align="center"
          justify="center"
          style={{
            width: iconSize,
            height: iconSize,
            borderRadius: 14,
            background: item.color || BRAND,
            color: "#fff",
            boxShadow: `0 8px 20px ${item.color || BRAND}44`,
            fontSize: screens.md ? 26 : 22,
            flexShrink: 0,
          }}
        >
          {item.icon}
        </Flex>

        <Text
          strong
          style={{
            fontSize: screens.md ? 15 : 14,
            color: "#1a1a1a",
            lineHeight: 1.2,
          }}
        >
          {item.label}
        </Text>
      </Flex>
    </Card>
  );
}
