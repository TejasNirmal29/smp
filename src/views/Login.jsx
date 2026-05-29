import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Flex,
  message,
  Tag,
  Divider,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
  SearchOutlined,
} from "@ant-design/icons";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@views/AuthContext.jsx";
import { addAuditLog, buildUserKey, getMfa } from "@utils/appState";

const { Text, Title } = Typography;
const BRAND = "#701a40";
const DARK = "#5a1430";
const GOLD = "#f5b041";

const USERS = [
  {
    username: "manager",
    password: "manager@123456",
    role: "manager",
    label: "Manager",
    name: "Admin Manager",
    companyName: "IGI",
  },
  {
    username: "technician",
    password: "tech@123456",
    role: "technician",
    label: "Technician",
    name: "Field Technician",
    companyName: "IGI",
  },
];

/* 3 demo tickets — one per status */
const DEMO_TICKETS = [
  { id: "IGI-2026-001", label: "Done", color: "green" },
  { id: "IGI-2026-002", label: "Partially Done", color: "blue" },
  { id: "IGI-2026-003", label: "Pending", color: "orange" },
];

export default function Login() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = ({ username, password }) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      const user = USERS.find(
        (u) =>
          u.username === username.trim().toLowerCase() &&
          u.password === password,
      );
      if (user) {
        const slug = user.companyName
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-");
        const userKey = buildUserKey({
          companySlug: slug,
          role: user.role,
          username: user.username,
        });
        const mfa = getMfa(userKey);
        message.success(`Welcome, ${user.label}!`);
        login(user);
        addAuditLog({
          actor: user.name,
          role: user.role,
          action: mfa.enabled ? "Login success (MFA enabled)" : "Login success",
          module: "Authentication",
          status: "success",
        });
        navigate(`/${slug}/${user.role}/home`, { replace: true });
      } else {
        addAuditLog({
          actor: username,
          role: "unknown",
          action: "Login failed",
          module: "Authentication",
          status: "failed",
        });
        setError("Invalid username or password.");
      }
      setLoading(false);
    }, 500);
  };

  return (
    <Flex
      vertical
      align="center"
      justify="center"
      style={{
        minHeight: "100dvh",
        background: `radial-gradient(
        circle at 50% 0%,
        #701a40 0%,
        #2d0a1a 100%
      )`,
        padding: "24px 16px",
      }}
    >
      {/* Brand */}
      <Flex vertical align="center" style={{ marginBottom: 32 }}>
        <Flex
          align="center"
          justify="center"
          style={{
            width: 60,
            height: 60,
            borderRadius: 16,
            background: GOLD,
            fontWeight: 800,
            fontSize: 26,
            color: BRAND,

            boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
            marginBottom: 14,
          }}
        >
          I
        </Flex>
        <Title level={3} style={{ color: "#fff", marginBottom: 0 }}>
          Service Management
        </Title>
        <Text
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: 12,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginTop: 2,
          }}
        >
          Login Portal
        </Text>
      </Flex>

      {/* Login card */}
      <Card
        bordered={false}
        style={{
          width: "100%",
          maxWidth: 400,
          borderRadius: 20,
          boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
        }}
      >
        <Title
          level={4}
          style={{ textAlign: "center", color: "#111", marginBottom: 6 }}
        >
          Sign In
        </Title>
        <Text
          style={{
            display: "block",
            textAlign: "center",
            color: "#888",
            fontSize: 13,
            marginBottom: 28,
          }}
        >
          Enter your credentials to continue
        </Text>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Username is required" }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: "#bbb" }} />}
              placeholder="Username"
              size="large"
              style={{ borderRadius: 10 }}
            />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Password is required" }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "#bbb" }} />}
              placeholder="Password"
              size="large"
              style={{ borderRadius: 10 }}
              iconRender={(v) =>
                v ? (
                  <EyeTwoTone twoToneColor={BRAND} />
                ) : (
                  <EyeInvisibleOutlined />
                )
              }
            />
          </Form.Item>

          {error && (
            <Text
              type="danger"
              style={{
                display: "block",
                textAlign: "center",
                marginBottom: 16,
                fontSize: 13,
              }}
            >
              {error}
            </Text>
          )}

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            loading={loading}
            style={{
              background: BRAND,
              borderColor: BRAND,
              borderRadius: 10,
              height: 48,
              fontWeight: 700,
              fontSize: 15,
              boxShadow: `0 4px 16px ${BRAND}44`,
            }}
          >
            Sign In
          </Button>
        </Form>

        <Flex
          vertical
          justify="space-between"
          align="center"
          wrap="wrap"
          gap={12}
          style={{ marginTop: 20 }}
        >
          <Text style={{ fontSize: 12, color: "#bbb" }}>
            Customer?{" "}
            <a
              href="/service-request?code=IGI"
              style={{ color: BRAND, fontWeight: 600, textDecoration: "none" }}
            >
              Submit a request →
            </a>
          </Text>
          <Text style={{ fontSize: 12, color: "#bbb" }}>
            <Link
              to="/track-ticket"
              style={{ color: BRAND, fontWeight: 600, textDecoration: "none" }}
            >
              <SearchOutlined style={{ marginRight: 4 }} />
              Track ticket →
            </Link>
          </Text>
        </Flex>

        <Flex justify="center" style={{ marginTop: 24 }}>
          <Text style={{ fontSize: 11, color: "#bfbfbf" }}>
            Powered by{" "}
            <span style={{ fontWeight: 600, color: GOLD }}>Iravya</span>
          </Text>
        </Flex>

        {/* Default credentials hint */}
        <Divider style={{ margin: "4px 0 12px" }}>
          <Text
            style={{
              color: "#ccc",
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Default credentials
          </Text>
        </Divider>
        <Flex vertical gap={10}>
          {USERS.map((u) => (
            <Flex
              key={u.role}
              justify="space-between"
              align="center"
              style={{
                background: "#f8f8f8",
                borderRadius: 10,
                padding: "10px 14px",
                border: "1px solid #f0f0f0",
                cursor: "pointer",
              }}
              onClick={() => {
                form.setFieldsValue({
                  username: u.username,
                  password: u.password,
                });
                setError("");
              }}
            >
              <Flex vertical gap={2}>
                <Flex align="center" gap={8}>
                  <Text
                    style={{ fontWeight: 700, fontSize: 13, color: "#222" }}
                  >
                    {u.label}
                  </Text>
                  <Tag
                    color={u.role === "manager" ? "purple" : "blue"}
                    style={{ fontSize: 10, margin: 0 }}
                  >
                    {u.role}
                  </Tag>
                </Flex>
                <Text style={{ fontSize: 12, color: "#999" }}>
                  {u.username} / {u.password}
                </Text>
              </Flex>
              <Text style={{ fontSize: 11, color: BRAND, fontWeight: 600 }}>
                Use →
              </Text>
            </Flex>
          ))}
        </Flex>
      </Card>
    </Flex>
  );
}
