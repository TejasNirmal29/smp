import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Card, Form, Input, Button, Typography, Flex, message, Tabs } from "antd";
import { LockOutlined, UserOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";

const { Text } = Typography;
const BRAND = "#701a40";

export default function ChangePassword({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();

  const onProfileFinish = (values) => {
    /* Replace with real API call */
    message.success("Profile updated successfully!");
    profileForm.setFieldsValue(values);
  };

  const onPasswordFinish = (values) => {
    if (values.newPassword !== values.confirmPassword) {
      message.error("New passwords do not match!");
      return;
    }
    /* Replace with real API call */
    message.success("Password changed successfully!");
    passwordForm.resetFields();
  };

  const profileInitialValues = {
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  };

  return (
    <AppLayout>
      <PageShell
        title="Account Settings"
        subtitle="Edit your profile or reset your password"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#784212"
      >
        <Card
          bordered={false}
          style={{ maxWidth: 560, width: "100%", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}
        >
          <Flex align="center" gap={10} style={{ marginBottom: 20 }}>
            <Flex align="center" justify="center"
              style={{ width: 44, height: 44, borderRadius: 12, background: BRAND, color: "#fff", fontSize: 20 }}>
              <UserOutlined />
            </Flex>
            <div>
              <Text strong style={{ display: "block", fontSize: 15 }}>Manage your account</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>Logged in as {user?.name || "User"}</Text>
            </div>
          </Flex>

          <Tabs
            defaultActiveKey="profile"
            items={[
              {
                key: "profile",
                label: "Edit Profile",
                children: (
                  <Form
                    form={profileForm}
                    layout="vertical"
                    onFinish={onProfileFinish}
                    requiredMark={false}
                    initialValues={profileInitialValues}
                  >
                    <Form.Item label="Full Name" name="name" rules={[{ required: true, message: "Enter your name" }]}>
                      <Input size="large" placeholder="Your full name" prefix={<UserOutlined style={{ color: "#bbb" }} />} style={{ borderRadius: 10 }} />
                    </Form.Item>

                    <Form.Item label="Email" name="email" rules={[{ required: true, message: "Enter your email" }, { type: "email", message: "Enter a valid email" }]}>
                      <Input size="large" placeholder="you@example.com" prefix={<MailOutlined style={{ color: "#bbb" }} />} style={{ borderRadius: 10 }} />
                    </Form.Item>

                    <Form.Item label="Phone" name="phone">
                      <Input size="large" placeholder="Phone number" prefix={<PhoneOutlined style={{ color: "#bbb" }} />} style={{ borderRadius: 10 }} />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" size="large" block
                      style={{ background: BRAND, borderColor: BRAND, borderRadius: 10, height: 46, fontWeight: 600, marginTop: 8 }}>
                      Save Profile
                    </Button>
                  </Form>
                ),
              },
              {
                key: "password",
                label: "Reset Password",
                children: (
                  <Form form={passwordForm} layout="vertical" onFinish={onPasswordFinish} requiredMark={false}>
                    <Form.Item label="Current Password" name="currentPassword" rules={[{ required: true, message: "Enter your current password" }]}>
                      <Input.Password size="large" placeholder="Your current password" style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
                    </Form.Item>

                    <Form.Item label="New Password" name="newPassword" rules={[{ required: true, message: "Enter a new password" }, { min: 6, message: "Minimum 6 characters" }]}>
                      <Input.Password size="large" placeholder="New password" style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
                    </Form.Item>

                    <Form.Item label="Confirm New Password" name="confirmPassword" rules={[{ required: true, message: "Please confirm your new password" }]}>
                      <Input.Password size="large" placeholder="Repeat new password" style={{ borderRadius: 10 }} prefix={<LockOutlined style={{ color: "#bbb" }} />} />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" size="large" block
                      style={{ background: BRAND, borderColor: BRAND, borderRadius: 10, height: 46, fontWeight: 600, marginTop: 8 }}>
                      Reset Password
                    </Button>
                  </Form>
                ),
              },
            ]}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}