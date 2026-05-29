import React, { useMemo, useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Form,
  Input,
  Button,
  Typography,
  Flex,
  message,
  Tabs,
  Tag,
  Space,
  Switch,
  Row,
  Col,
} from "antd";
import {
  LockOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import {
  addAuditLog,
  buildUserKey,
  getMfa,
  getProfile,
  setMfa,
  setProfile,
} from "@utils/appState";

const { Text } = Typography;
const BRAND = "#701a40";

function maskSecret(secret = "") {
  if (!secret) return "";
  if (secret.length <= 4) return "*".repeat(secret.length);
  return `${"*".repeat(secret.length - 4)}${secret.slice(-4)}`;
}

function buildOtpAuthUri({ companySlug, role, userName, secret }) {
  const issuer = `SMP ${companySlug?.toUpperCase() || "ORG"}`;
  const account = `${role || "user"}:${(userName || "account").replace(/\s+/g, "")}`;
  return `otpauth://totp/${encodeURIComponent(account)}?secret=${encodeURIComponent(secret)}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=30`;
}

export default function Settings({ role = "manager" }) {
  const { user, updateUser } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();
  const userKey = buildUserKey(user);

  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [mfaForm] = Form.useForm();

  const profileDefaults = useMemo(() => {
    const saved = getProfile(userKey, {});
    return {
      name: saved.name || user?.name || "",
      email: saved.email || user?.email || "",
      phone: saved.phone || user?.phone || "",
    };
  }, [user, userKey]);

  const [mfaState, setMfaState] = useState(getMfa(userKey));
  const [demoSecret, setDemoSecret] = useState(
    mfaState.secret || "JBSWY3DPEHPK3PXP",
  );

  const otpAuthUri = buildOtpAuthUri({
    companySlug: user?.companySlug,
    role: resolvedRole,
    userName: user?.name || user?.username,
    secret: demoSecret,
  });
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(otpAuthUri)}`;

  const onProfileFinish = (values) => {
    setProfile(userKey, values);
    updateUser(values);
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: "Updated profile",
      module: "Settings",
      status: "success",
    });
    message.success("Profile updated successfully");
  };

  const onPasswordFinish = (values) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("New passwords do not match");
      return;
    }
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: "Changed password",
      module: "Settings",
      status: "success",
    });
    message.success("Password changed successfully");
    passwordForm.resetFields();
  };

  const onEnableMfa = ({ secret, code }) => {
    if (!/^\d{6}$/.test(code || "")) {
      message.error("Enter a valid 6-digit authenticator code");
      return;
    }
    if (!secret || secret.trim().length < 8) {
      message.error("Secret must be at least 8 characters");
      return;
    }

    if (code !== "123456") {
      message.error("Use demo OTP code 123456 to enable MFA in this demo");
      return;
    }

    const nextState = {
      enabled: true,
      secret: secret.trim(),
      updatedAt: new Date().toISOString(),
    };
    setMfa(userKey, nextState);
    setMfaState(nextState);
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: "Enabled MFA",
      module: "Security",
      status: "success",
    });
    message.success("MFA enabled");
  };

  const onDisableMfa = (checked) => {
    if (!checked) {
      const nextState = {
        enabled: false,
        secret: "",
        updatedAt: new Date().toISOString(),
      };
      setMfa(userKey, nextState);
      setMfaState(nextState);
      mfaForm.resetFields();
      addAuditLog({
        actor: user?.name || "Unknown",
        role: resolvedRole,
        action: "Disabled MFA",
        module: "Security",
        status: "success",
      });
      message.info("MFA disabled");
    }
  };

  return (
    <AppLayout>
      <PageShell
        title="Settings"
        subtitle="Manage profile, security and activity"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#784212"
      >
        <Card
          bordered={false}
          style={{
            maxWidth: 760,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <Tabs
            defaultActiveKey="profile"
            items={[
              {
                key: "profile",
                label: "Profile",
                children: (
                  <Form
                    form={profileForm}
                    layout="vertical"
                    onFinish={onProfileFinish}
                    requiredMark={false}
                    initialValues={profileDefaults}
                  >
                    <Form.Item
                      label="Full Name"
                      name="name"
                      rules={[{ required: true, message: "Enter your name" }]}
                    >
                      <Input
                        size="large"
                        placeholder="Your full name"
                        prefix={<UserOutlined style={{ color: "#bbb" }} />}
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>

                    <Form.Item
                      label="Email"
                      name="email"
                      rules={[
                        { required: true, message: "Enter your email" },
                        { type: "email", message: "Enter a valid email" },
                      ]}
                    >
                      <Input
                        size="large"
                        placeholder="you@example.com"
                        prefix={<MailOutlined style={{ color: "#bbb" }} />}
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>

                    <Form.Item label="Phone" name="phone">
                      <Input
                        size="large"
                        placeholder="Phone number"
                        prefix={<PhoneOutlined style={{ color: "#bbb" }} />}
                        style={{ borderRadius: 10 }}
                      />
                    </Form.Item>

                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      block
                      style={{
                        background: BRAND,
                        borderColor: BRAND,
                        borderRadius: 10,
                        height: 46,
                        fontWeight: 600,
                        marginTop: 8,
                      }}
                    >
                      Save Profile
                    </Button>
                  </Form>
                ),
              },
              {
                key: "password",
                label: "Password",
                children: (
                  <Form
                    form={passwordForm}
                    layout="vertical"
                    onFinish={onPasswordFinish}
                    requiredMark={false}
                  >
                    <Form.Item
                      label="Current Password"
                      name="currentPassword"
                      rules={[
                        {
                          required: true,
                          message: "Enter your current password",
                        },
                      ]}
                    >
                      <Input.Password
                        size="large"
                        placeholder="Your current password"
                        style={{ borderRadius: 10 }}
                        prefix={<LockOutlined style={{ color: "#bbb" }} />}
                      />
                    </Form.Item>

                    <Form.Item
                      label="New Password"
                      name="newPassword"
                      rules={[
                        { required: true, message: "Enter a new password" },
                        { min: 6, message: "Minimum 6 characters" },
                      ]}
                    >
                      <Input.Password
                        size="large"
                        placeholder="New password"
                        style={{ borderRadius: 10 }}
                        prefix={<LockOutlined style={{ color: "#bbb" }} />}
                      />
                    </Form.Item>

                    <Form.Item
                      label="Confirm New Password"
                      name="confirmPassword"
                      rules={[
                        {
                          required: true,
                          message: "Please confirm your new password",
                        },
                      ]}
                    >
                      <Input.Password
                        size="large"
                        placeholder="Repeat new password"
                        style={{ borderRadius: 10 }}
                        prefix={<LockOutlined style={{ color: "#bbb" }} />}
                      />
                    </Form.Item>

                    <Button
                      type="primary"
                      htmlType="submit"
                      size="large"
                      block
                      style={{
                        background: BRAND,
                        borderColor: BRAND,
                        borderRadius: 10,
                        height: 46,
                        fontWeight: 600,
                        marginTop: 8,
                      }}
                    >
                      Update Password
                    </Button>
                  </Form>
                ),
              },
              {
                key: "mfa",
                label: "MFA",
                children: (
                  <Row gutter={[16, 16]}>
                    <Col xs={24} lg={10}>
                      <Card style={{ borderRadius: 12, height: "100%" }}>
                        <Space align="start" size={12}>
                          <QrcodeOutlined
                            style={{ fontSize: 20, color: BRAND }}
                          />
                          <Flex vertical gap={8}>
                            <Text strong>Authenticator QR (Demo)</Text>
                            <img
                              src={qrImageUrl}
                              alt="MFA QR"
                              width={190}
                              height={190}
                              style={{
                                borderRadius: 10,
                                border: "1px solid #eee",
                              }}
                            />
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              Domain: {user?.companySlug || "demo-company"}
                            </Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>
                              Demo OTP: 123456
                            </Text>
                          </Flex>
                        </Space>
                      </Card>
                    </Col>
                    <Col xs={24} lg={14}>
                      <Form
                        form={mfaForm}
                        layout="vertical"
                        onFinish={onEnableMfa}
                        requiredMark={false}
                        initialValues={{ secret: demoSecret }}
                      >
                        <Flex
                          align="center"
                          justify="space-between"
                          style={{ marginBottom: 12 }}
                        >
                          <Space>
                            <SafetyCertificateOutlined
                              style={{ color: BRAND }}
                            />
                            <Text strong>Authenticator App (TOTP)</Text>
                          </Space>
                          <Switch
                            checked={mfaState.enabled}
                            onChange={onDisableMfa}
                            checkedChildren="On"
                            unCheckedChildren="Off"
                          />
                        </Flex>

                        <Text
                          type="secondary"
                          style={{ display: "block", marginBottom: 14 }}
                        >
                          Scan QR in Google or Microsoft Authenticator, or copy
                          secret manually. This demo accepts code 123456.
                        </Text>

                        <Form.Item
                          label="Secret Key"
                          name="secret"
                          extra={
                            mfaState.enabled
                              ? `Saved secret: ${maskSecret(mfaState.secret)}`
                              : ""
                          }
                          rules={[
                            {
                              required: true,
                              message: "Enter your MFA secret",
                            },
                          ]}
                        >
                          <Input
                            size="large"
                            placeholder="Example: JBSWY3DPEHPK3PXP"
                            style={{ borderRadius: 10 }}
                            disabled={mfaState.enabled}
                            onChange={(e) => setDemoSecret(e.target.value)}
                          />
                        </Form.Item>

                        <Form.Item
                          label="OTP Code"
                          name="code"
                          rules={[
                            {
                              required: true,
                              message: "Enter the 6-digit code",
                            },
                            {
                              pattern: /^\d{6}$/,
                              message: "Code must be 6 digits",
                            },
                          ]}
                        >
                          <Input
                            size="large"
                            maxLength={6}
                            placeholder="123456"
                            style={{ borderRadius: 10 }}
                            disabled={mfaState.enabled}
                          />
                        </Form.Item>

                        <Form.Item label="OTP Auth URI (Demo)">
                          <Input.TextArea
                            value={otpAuthUri}
                            rows={3}
                            readOnly
                            style={{ borderRadius: 10 }}
                          />
                        </Form.Item>

                        <Button
                          type={mfaState.enabled ? "default" : "primary"}
                          htmlType={mfaState.enabled ? "button" : "submit"}
                          size="large"
                          block
                          style={{
                            background: mfaState.enabled ? "#ffffff" : BRAND,
                            borderColor: mfaState.enabled ? "#d9d9d9" : BRAND,
                            color: mfaState.enabled ? BRAND : "#ffffff",
                            borderRadius: 10,
                            height: 46,
                            fontWeight: 600,
                          }}
                        >
                          {mfaState.enabled ? "MFA Enabled" : "Enable MFA"}
                        </Button>
                      </Form>
                    </Col>
                  </Row>
                ),
              },
            ]}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
