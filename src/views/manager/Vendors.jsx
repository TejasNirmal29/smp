import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Card,
  Space,
  Typography,
  Popconfirm,
  message,
  Tag,
  Row,
  Col,
  Select,
} from "antd";
import { PlusOutlined, DeleteOutlined, ShopOutlined } from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";
import { getVendors, setVendors } from "@utils/appState";

const { Title } = Typography;
const { Option } = Select;
const BRAND = "#701a40";
const ACCENT = "#2e86c1";

function renderProducts(products = []) {
  if (!products.length) return <Tag>Not set</Tag>;

  const visibleProducts = products.slice(0, 2);
  const remainingCount = products.length - visibleProducts.length;

  return (
    <Space wrap size={6}>
      {visibleProducts.map((product) => (
        <Tag key={product} color="geekblue">
          {product}
        </Tag>
      ))}
      {remainingCount > 0 && <Tag color="default">+{remainingCount} more</Tag>}
    </Space>
  );
}

export default function Vendors() {
  const cp = useCompanyPath();
  const [vendors, setVendorState] = useState(getVendors());
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const totalProducts = vendors.reduce(
    (count, vendor) => count + (vendor.products?.length || 0),
    0,
  );

  const handleDelete = (id) => {
    const next = vendors.filter((vendor) => vendor.id !== id);
    setVendorState(next);
    setVendors(next);
    message.success("Vendor removed.");
  };

  const handleAdd = (values) => {
    const next = [
      {
        ...values,
        products:
          typeof values.products === "string"
            ? values.products
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
            : values.products || [],
        id: Date.now(),
        status: values.status || "Active",
      },
      ...vendors,
    ];
    setVendorState(next);
    setVendors(next);
    message.success(`${values.name} added successfully.`);
    setModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      width: 70,
      render: (_, row, index) => index + 1,
    },
    {
      title: "Vendor Name",
      dataIndex: "name",
      width: 220,
      render: (value, row) => (
        <Space direction="vertical" size={0}>
          <strong>{value}</strong>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {row.city}
          </Typography.Text>
        </Space>
      ),
    },
    { title: "Contact", dataIndex: "contact", width: 130 },
    { title: "Email", dataIndex: "email", ellipsis: true, width: 220 },
    {
      title: "Category",
      dataIndex: "category",
      width: 150,
      render: (value) => <Tag color="purple">{value}</Tag>,
    },
    {
      title: "Products",
      dataIndex: "products",
      width: 240,
      render: (values) => renderProducts(values),
    },
    {
      title: "Scope",
      dataIndex: "scope",
      width: 150,
      render: (value) => (
        <Tag color={value === "Specific Vendor" ? "gold" : "green"}>
          {value}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 120,
      render: (value) => (
        <Tag color={value === "Inactive" ? "red" : "blue"}>
          {value || "Active"}
        </Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 110,
      render: (_, row) => (
        <Popconfirm
          title="Remove this vendor?"
          okText="Yes, Remove"
          cancelText="Cancel"
          onConfirm={() => handleDelete(row.id)}
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
        >
          <Button size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Vendors"
        subtitle="Manage vendor partners and supplied products"
        backPath={cp("/manager/home")}
        accentColor={ACCENT}
      >
        <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
          <Col xs={24} md={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <Title level={4} style={{ margin: 0 }}>
                {vendors.length}
              </Title>
              <Typography.Text type="secondary">Total vendors</Typography.Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <Title level={4} style={{ margin: 0 }}>
                {totalProducts}
              </Title>
              <Typography.Text type="secondary">
                Listed products
              </Typography.Text>
            </Card>
          </Col>
          <Col xs={24} md={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              }}
            >
              <Space direction="vertical" size={4}>
                <Typography.Text type="secondary">Quick action</Typography.Text>
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => setModalOpen(true)}
                  style={{
                    background: BRAND,
                    borderColor: BRAND,
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                >
                  Add Vendor
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>

        <Card
          bordered={false}
          style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          bodyStyle={{ padding: 0 }}
        >
          <Table
            dataSource={vendors}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 8, showSizeChanger: false }}
            scroll={{ x: 1280 }}
            size="middle"
            tableLayout="fixed"
            locale={{ emptyText: "No vendors added yet." }}
          />
        </Card>

        <Modal
          title="Add Vendor"
          open={modalOpen}
          onOk={() => form.submit()}
          onCancel={() => {
            setModalOpen(false);
            form.resetFields();
          }}
          okText="Save"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          width={720}
          destroyOnClose
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAdd}
            style={{ marginTop: 12 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Vendor Name"
                  name="name"
                  rules={[{ required: true, message: "Enter vendor name" }]}
                >
                  <Input placeholder="Vendor name" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Contact"
                  name="contact"
                  rules={[{ required: true, message: "Enter contact number" }]}
                >
                  <Input placeholder="10-digit mobile" maxLength={10} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[{ type: "email", message: "Enter valid email" }]}
                >
                  <Input placeholder="sales@vendor.com" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="City"
                  name="city"
                  rules={[{ required: true, message: "Enter city" }]}
                >
                  <Input placeholder="City" />
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item
                  label="Products Supplied"
                  name="products"
                  extra="Comma-separated list of products the vendor can supply"
                >
                  <Input placeholder="Laptop, Server, Firewall" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Category"
                  name="category"
                  initialValue="IT Supplies"
                  rules={[{ required: true }]}
                >
                  <Select>
                    <Option value="IT Supplies">IT Supplies</Option>
                    <Option value="Server Parts">Server Parts</Option>
                    <Option value="Networking">Networking</Option>
                    <Option value="Warranty Service">Warranty Service</Option>
                    <Option value="Other">Other</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Scope"
                  name="scope"
                  initialValue="All Vendors"
                  rules={[{ required: true }]}
                >
                  <Select>
                    <Option value="All Vendors">All Vendors</Option>
                    <Option value="Specific Vendor">Specific Vendor</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
