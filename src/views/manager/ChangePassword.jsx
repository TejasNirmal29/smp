import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Card, Form, Input, Button, Typography, Flex, message } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";

const { Text } = Typography;
const BRAND = "#701a40";

export default function ChangePassword({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();
  const [form]       = Form.useForm();

  const onFinish = (values) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("New passwords do not match!");
      return;
    }
    /* Replace with real API call */
    message.success("Password changed successfully!");
    form.resetFields();
  };

  return (
    <AppLayout>
      <PageShell
        title="Change Password"
        subtitle="Update your account password"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#784212"
      >
        <Card
          bordered={false}
          style={{ maxWidth: 440, width: "100%", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
        >
          <Flex align="center" gap={10} style={{ marginBottom: 24 }}>
            <Flex align="center" justify="center"
              style={{ width: 44, height: 44, borderRadius: 12, background: BRAND, color: "#fff", fontSize: 20 }}>
              <LockOutlined />
            </Flex>
            <div>
              <Text strong style={{ display: "block", fontSize: 15 }}>Update Password</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>Logged in as {user?.name || "User"}</Text>
            </div>
          </Flex>

          <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
            <Form.Item label="Current Password" name="currentPassword"
              rules={[{ required: true, message: "Enter your current password" }]}>
              <Input.Password size="large" placeholder="Your current password"
                style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
            </Form.Item>

            <Form.Item label="New Password" name="newPassword"
              rules={[{ required: true, message: "Enter a new password" }, { min: 6, message: "Minimum 6 characters" }]}>
              <Input.Password size="large" placeholder="New password"
                style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
            </Form.Item>

            <Form.Item label="Confirm New Password" name="confirmPassword"
              rules={[{ required: true, message: "Please confirm your new password" }]}>
              <Input.Password size="large" placeholder="Repeat new password"
                style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
            </Form.Item>

            <Button type="primary" htmlType="submit" size="large" block
              style={{ background: BRAND, borderColor: BRAND, borderRadius: 10, height: 46, fontWeight: 600, marginTop: 8 }}>
              Change Password
            </Button>
          </Form>
        </Card>
      </PageShell>
    </AppLayout>
  );
}