import React from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Typography, Button, Grid } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

/**
 * PageShell
 * Clean modern white layout wrapper
 */
export default function PageShell({
  title,
  subtitle,
  backPath,
  accentColor = "#1677ff",
  children,
}) {
  const navigate = useNavigate();
  const screens = useBreakpoint();

  return (
    <Flex
      vertical
      style={{
        minHeight: "calc(100dvh - 70px)",
        background: "#f7f8fa",
      }}
    >
      {/* Top bar */}
      <Flex
        align="center"
        gap={14}
        style={{
          background: "#ffffff",
          padding: screens.md ? "18px 36px" : "16px 18px",
          borderBottom: "1px solid #eee",
          boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        }}
      >
        {backPath && (
          <Button
            type="text"
            shape="circle"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(backPath)}
            style={{
              background: "#f4f4f4",
              flexShrink: 0,
            }}
          />
        )}

        <Flex vertical gap={2}>
          <Title
            level={screens.md ? 3 : 4}
            style={{
              color: "#111",
              margin: 0,
              fontWeight: 600,
            }}
          >
            {title}
          </Title>

          {subtitle && (
            <Text
              style={{
                color: "#666",
                fontSize: 13,
              }}
            >
              {subtitle}
            </Text>
          )}
        </Flex>
      </Flex>

      {/* Body */}
      <Flex
        vertical
        style={{
          flex: 1,
          padding: screens.md ? "32px 40px" : "20px 16px",
          maxWidth: 1200,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {children}
      </Flex>
    </Flex>
  );
}
