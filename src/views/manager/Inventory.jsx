import React, { useMemo, useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Form,
  Input,
  InputNumber,
  Select,
  Card,
  Typography,
  Row,
  Col,
  Tag,
  message,
  Space,
  Modal,
} from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import {
  addAuditLog,
  getCategories,
  getInventory,
  setInventory,
} from "@utils/appState";

const { Option } = Select;
const { Text } = Typography;
const BRAND = "#701a40";

export default function Inventory({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const [inventory, setLocalInventory] = useState(getInventory());
  const [searchText, setSearchText] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [form] = Form.useForm();

  const categories = getCategories();

  const filteredData = useMemo(
    () =>
      inventory.filter(
        (item) =>
          item.name.toLowerCase().includes(searchText.toLowerCase()) ||
          item.sku.toLowerCase().includes(searchText.toLowerCase()),
      ),
    [inventory, searchText],
  );

  const onAdd = (values) => {
    const next = [
      ...inventory,
      {
        id: inventory.length ? Math.max(...inventory.map((x) => x.id)) + 1 : 1,
        ...values,
      },
    ];
    setLocalInventory(next);
    setInventory(next);
    addAuditLog({
      actor: user?.name || "Unknown",
      role: resolvedRole,
      action: `Added inventory item: ${values.name}`,
      module: "Inventory",
      status: "success",
    });
    message.success("Inventory item added");
    setOpenAdd(false);
    form.resetFields();
  };

  const columns = [
    { title: "ID", dataIndex: "id", width: 70 },
    { title: "Item", dataIndex: "name", width: 220 },
    { title: "SKU", dataIndex: "sku", width: 160 },
    {
      title: "Category",
      dataIndex: "category",
      width: 140,
      render: (c) => <Tag>{c}</Tag>,
    },
    {
      title: "Price",
      dataIndex: "price",
      width: 120,
      render: (v) => `INR ${Number(v || 0).toLocaleString("en-IN")}`,
    },
    {
      title: "Stock",
      dataIndex: "stock",
      width: 100,
      align: "center",
      render: (s) => (
        <Tag color={s <= 5 ? "red" : s <= 10 ? "orange" : "green"}>{s}</Tag>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Inventory"
        subtitle="Manage stock and categories"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#7d6608"
      >
        <Card
          bordered={false}
          style={{
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          <Row gutter={[12, 12]} style={{ marginBottom: 14 }}>
            <Col xs={24} md={14}>
              <Input
                size="large"
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search by item name or SKU"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={24} md={10}>
              <Space style={{ width: "100%", justifyContent: "flex-end" }}>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  size="large"
                  onClick={() => setOpenAdd(true)}
                  style={{ background: BRAND, borderColor: BRAND }}
                >
                  Add Item
                </Button>
              </Space>
            </Col>
          </Row>

          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredData}
            pagination={{ pageSize: 8 }}
            scroll={{ x: 820 }}
          />

          <Text type="secondary" style={{ display: "block", marginTop: 10 }}>
            Category options are managed from Settings and reused in call forms.
          </Text>
        </Card>

        <Modal
          title="Add Inventory Item"
          open={openAdd}
          onCancel={() => setOpenAdd(false)}
          footer={null}
          destroyOnClose
        >
          <Form form={form} layout="vertical" onFinish={onAdd}>
            <Form.Item
              label="Item Name"
              name="name"
              rules={[{ required: true, message: "Enter item name" }]}
            >
              <Input size="large" placeholder="Item name" />
            </Form.Item>

            <Form.Item
              label="SKU"
              name="sku"
              rules={[{ required: true, message: "Enter SKU" }]}
            >
              <Input size="large" placeholder="SKU code" />
            </Form.Item>

            <Form.Item
              label="Category"
              name="category"
              rules={[{ required: true, message: "Select category" }]}
            >
              <Select size="large" placeholder="Select category">
                {categories.map((cat) => (
                  <Option key={cat.value} value={cat.label}>
                    {cat.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Row gutter={12}>
              <Col span={12}>
                <Form.Item
                  label="Price"
                  name="price"
                  rules={[{ required: true, message: "Enter price" }]}
                >
                  <InputNumber
                    size="large"
                    min={0}
                    style={{ width: "100%" }}
                    placeholder="0"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Stock"
                  name="stock"
                  rules={[{ required: true, message: "Enter stock" }]}
                >
                  <InputNumber
                    size="large"
                    min={0}
                    style={{ width: "100%" }}
                    placeholder="0"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Button
              htmlType="submit"
              type="primary"
              size="large"
              block
              style={{ background: BRAND, borderColor: BRAND }}
            >
              Save Item
            </Button>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
