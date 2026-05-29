import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Table,
  Form,
  Input,
  Button,
  Space,
  Tag,
  message,
  Popconfirm,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import { addAuditLog, getCategories, setCategories } from "@utils/appState";

const BRAND = "#701a40";

export default function Categories({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();
  const [form] = Form.useForm();

  const [categories, setLocalCategories] = useState(getCategories());
  const canEdit = resolvedRole === "manager";

  const onAddCategory = ({ categoryName }) => {
    const raw = categoryName.trim();
    const exists = categories.some(
      (item) => item.label.toLowerCase() === raw.toLowerCase(),
    );
    if (exists) {
      message.error("Category already exists");
      return;
    }

    const value = raw.replace(/\s+/g, "_").toUpperCase();
    const next = [...categories, { value, label: raw, isDefault: false }];
    setLocalCategories(next);
    setCategories(next);
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: `Added category: ${raw}`,
      module: "Categories",
      status: "success",
    });
    message.success("Category added");
    form.resetFields();
  };

  const onDeleteCategory = (value) => {
    const target = categories.find((item) => item.value === value);
    if (!target || target.isDefault) return;

    const next = categories.filter((item) => item.value !== value);
    setLocalCategories(next);
    setCategories(next);
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: `Removed category: ${target.label}`,
      module: "Categories",
      status: "success",
    });
    message.success("Category removed");
  };

  const dataSource = categories.map((item, index) => ({
    ...item,
    key: item.value,
    no: index + 1,
    type: item.isDefault ? "Default" : "Custom",
  }));

  const columns = [
    { title: "No", dataIndex: "no", width: 70 },
    { title: "Category Name", dataIndex: "label", width: 280 },
    {
      title: "Type",
      dataIndex: "type",
      width: 140,
      render: (value) => (
        <Tag color={value === "Default" ? "blue" : "purple"}>{value}</Tag>
      ),
    },
    {
      title: "Code",
      dataIndex: "value",
      width: 220,
      render: (value) => <Tag>{value}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      width: 140,
      render: (_, record) => {
        if (!canEdit || record.isDefault) return <Tag>Protected</Tag>;
        return (
          <Popconfirm
            title="Delete this category?"
            okText="Delete"
            cancelText="Cancel"
            onConfirm={() => onDeleteCategory(record.value)}
          >
            <Button danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        );
      },
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Categories"
        subtitle="Reusable product categories used across call and inventory forms"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#5b2c6f"
      >
        <Card
          bordered={false}
          style={{
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          {canEdit && (
            <Form
              form={form}
              layout="inline"
              onFinish={onAddCategory}
              style={{ marginBottom: 14, gap: 8 }}
            >
              <Form.Item
                name="categoryName"
                rules={[{ required: true, message: "Enter category name" }]}
              >
                <Input size="large" placeholder="Add new category" />
              </Form.Item>
              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<PlusOutlined />}
                  size="large"
                  style={{ background: BRAND, borderColor: BRAND }}
                >
                  Add Category
                </Button>
              </Form.Item>
            </Form>
          )}

          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={{ pageSize: 8 }}
            scroll={{ x: 880 }}
          />

          {!canEdit && (
            <Space style={{ marginTop: 8 }}>
              <Tag color="blue">View only</Tag>
              Technicians can use categories in forms. Managers can edit them.
            </Space>
          )}
        </Card>
      </PageShell>
    </AppLayout>
  );
}
