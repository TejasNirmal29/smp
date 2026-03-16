import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Form,
  Input,
  Select,
  Button,
  Card,
  Row,
  Col,
  message,
  Divider,
  Tag,
  Space,
  Typography,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  AppstoreAddOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;
const { TextArea } = Input;
const { Text } = Typography;

const BRAND = "#701a40";

/* Mock Customers - Indian IT Companies */
const customers = [
  {
    name: "Tata Consultancy Services (TCS)",
    phone: "9876543210",
    email: "tcs@company.com",
  },
  {
    name: "Infosys Limited",
    phone: "9123456789",
    email: "infosys@company.com",
  },
  {
    name: "Wipro Technologies",
    phone: "9988776655",
    email: "wipro@company.com",
  },
  {
    name: "HCL Technologies",
    phone: "9765432109",
    email: "hcl@company.com",
  },
  {
    name: "Tech Mahindra Limited",
    phone: "9112345678",
    email: "techmahindra@company.com",
  },
];

/* Mock Technicians */
const technicians = [
  { id: 1, name: "Arjun Sharma" },
  { id: 2, name: "Vijay Patil" },
  { id: 3, name: "Ravi Mehta" },
  { id: 4, name: "Suresh Kumar" },
];

/* Default product categories */
const DEFAULT_CATEGORIES = [
  { value: "Laptop", label: "💻 Laptop", isDefault: true },
  { value: "Desktop", label: "🖥️ Desktop Workstation", isDefault: true },
  { value: "Workstation", label: "⚙️ Workstation", isDefault: true },
  { value: "Switches", label: "🔀 Network Switches", isDefault: true },
  { value: "Server", label: "📦 Server", isDefault: true },
  { value: "Firewall", label: "🛡️ Firewall", isDefault: true },
  { value: "Storage", label: "💾 Storage", isDefault: true },
  { value: "Other", label: "📱 Other", isDefault: true },
];

export default function ManagerAddCall() {
  const [form] = Form.useForm();
  const [categoryForm] = Form.useForm();
  const navigate = useNavigate();
  const cp = useCompanyPath();

  const [productCategories, setProductCategories] =
    useState(DEFAULT_CATEGORIES);
  const [showCategoryManager, setShowCategoryManager] = useState(false);

  // Company select auto-fills company phone & email only
  const onCustomerChange = (value) => {
    const customer = customers.find((c) => c.phone === value);
    if (customer) {
      form.setFieldsValue({
        companyPhone: customer.phone,
        companyEmail: customer.email,
        // Clear POC fields so user fills them fresh for this call
        pocName: undefined,
        pocPhone: undefined,
        pocEmail: undefined,
      });
    }
  };

  const onFinish = (values) => {
    console.log("New Call:", values);
    message.success("Call added successfully!");
    form.resetFields();
    navigate(cp("/manager/all-calls"));
  };

  const handleAddCategory = () => {
    categoryForm.validateFields().then((vals) => {
      const emoji = vals.emoji?.trim() || "🔧";
      const name = vals.categoryName?.trim();
      if (!name) return;

      const value = name.replace(/\s+/g, "_").toUpperCase();

      if (productCategories.some((c) => c.value === value)) {
        message.error("Category already exists!");
        return;
      }

      setProductCategories((prev) => [
        ...prev,
        { value, label: `${emoji} ${name}`, isDefault: false },
      ]);
      categoryForm.resetFields();
      message.success(`Category "${name}" added!`);
    });
  };

  const handleDeleteCategory = (value) => {
    setProductCategories((prev) => prev.filter((c) => c.value !== value));
    message.info("Category removed.");
  };

  return (
    <AppLayout>
      <PageShell
        title="Add New Call"
        subtitle="Register a new service call"
        backPath={cp("/manager/home")}
        accentColor="#f5b041"
      >
        {/* ── Main Call Form ── */}
        <Card
          bordered={false}
          style={{
            maxWidth: 760,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
            marginBottom: 24,
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            requiredMark
            scrollToFirstError
          >
            <Row gutter={16}>
              {/* ── Company Search ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Company"
                  name="customer"
                  rules={[{ required: true, message: "Select company" }]}
                >
                  <Select
                    showSearch
                    size="large"
                    placeholder="Search company"
                    optionFilterProp="children"
                    onChange={onCustomerChange}
                  >
                    {customers.map((c) => (
                      <Option key={c.phone} value={c.phone}>
                        {c.name} — {c.phone}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* ── POC Name (editable) ── */}
              <Col xs={24} md={8}>
                <Form.Item
                  label="POC Name"
                  name="pocName"
                  rules={[{ required: true, message: "Enter POC name" }]}
                >
                  <Input size="large" placeholder="e.g. Rajesh Singh" />
                </Form.Item>
              </Col>

              {/* ── POC Phone (editable) ── */}
              <Col xs={24} md={8}>
                <Form.Item
                  label="POC Phone"
                  name="pocPhone"
                  rules={[
                    { required: true, message: "Enter POC phone" },
                    {
                      pattern: /^[0-9]{10}$/,
                      message: "Enter valid 10-digit number",
                    },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="10-digit mobile"
                    maxLength={10}
                  />
                </Form.Item>
              </Col>

              {/* ── POC Email (editable) ── */}
              <Col xs={24} md={8}>
                <Form.Item
                  label="POC Email"
                  name="pocEmail"
                  rules={[
                    { required: true, message: "Enter POC email" },
                    { type: "email", message: "Enter valid email" },
                  ]}
                >
                  <Input size="large" placeholder="poc@company.com" />
                </Form.Item>
              </Col>

              <Col xs={24}>
                <Divider style={{ margin: "4px 0 8px" }} />
              </Col>

              {/* ── Product Type ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Product Type"
                  name="product"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Product Type" size="large">
                    {productCategories.map((cat) => (
                      <Option key={cat.value} value={cat.value}>
                        {cat.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* ── Technician ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Assign Technician"
                  name="technician"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Select technician" size="large">
                    {technicians.map((t) => (
                      <Option key={t.id} value={t.name}>
                        {t.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* ── Priority ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Priority"
                  name="priority"
                  initialValue="Normal"
                  rules={[{ required: true }]}
                >
                  <Select size="large">
                    <Option value="Low">Low</Option>
                    <Option value="Normal">Normal</Option>
                    <Option value="High">High</Option>
                    <Option value="Urgent">Urgent</Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* ── Status ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Call Status"
                  name="status"
                  initialValue="Pending"
                  rules={[{ required: true }]}
                >
                  <Select size="large">
                    <Option value="Pending">🟠 Pending</Option>
                    <Option value="Partially Done">🔵 Partially Done</Option>
                    <Option value="Done">🟢 Done</Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* ── Issue Brief ── */}
              <Col xs={24}>
                <Form.Item
                  label="Issue Brief"
                  name="issueBrief"
                  rules={[{ required: true }]}
                >
                  <Input
                    size="large"
                    placeholder="Short issue title"
                    maxLength={100}
                    showCount
                  />
                </Form.Item>
              </Col>

              {/* ── Description ── */}
              <Col xs={24}>
                <Form.Item
                  label="Description"
                  name="description"
                  rules={[{ required: true }]}
                >
                  <TextArea
                    rows={4}
                    placeholder="Detailed problem description"
                    maxLength={500}
                    showCount
                  />
                </Form.Item>
              </Col>

              {/* ── Address ── */}
              <Col xs={24}>
                <Form.Item
                  label="Service Location"
                  name="address"
                  rules={[{ required: true }]}
                >
                  <TextArea rows={3} placeholder="Service location address" />
                </Form.Item>
              </Col>
            </Row>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              style={{
                background: BRAND,
                borderColor: BRAND,
                borderRadius: 10,
                height: 48,
                fontWeight: 600,
                marginTop: 10,
              }}
            >
              Add Call
            </Button>
          </Form>
        </Card>

        {/* ── Manager-Only: Custom Product Category Manager ── */}
        <Card
          bordered={false}
          style={{
            maxWidth: 760,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
          }}
          title={
            <Space>
              <AppstoreAddOutlined style={{ color: BRAND }} />
              <span style={{ color: BRAND, fontWeight: 700 }}>
                Manage Product Categories
              </span>
              <Tag color="volcano" style={{ fontSize: 11 }}>
                Manager Only
              </Tag>
            </Space>
          }
          extra={
            <Button
              type="link"
              style={{ color: BRAND, fontWeight: 600 }}
              onClick={() => setShowCategoryManager((v) => !v)}
            >
              {showCategoryManager ? "Hide" : "Expand"}
            </Button>
          }
        >
          {showCategoryManager && (
            <>
              <Form
                form={categoryForm}
                layout="inline"
                style={{ marginBottom: 20, flexWrap: "wrap", gap: 8 }}
              >
                <Form.Item
                  name="emoji"
                  style={{ width: 80, marginBottom: 8 }}
                  tooltip="Paste an emoji (optional)"
                >
                  <Input size="large" placeholder="🔧" maxLength={4} />
                </Form.Item>
                <Form.Item
                  name="categoryName"
                  rules={[{ required: true, message: "Enter category name" }]}
                  style={{ flex: 1, minWidth: 180, marginBottom: 8 }}
                >
                  <Input
                    size="large"
                    placeholder="Category name (e.g. Printer)"
                  />
                </Form.Item>
                <Form.Item style={{ marginBottom: 8 }}>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    style={{ background: BRAND, borderColor: BRAND }}
                    onClick={handleAddCategory}
                  >
                    Add Category
                  </Button>
                </Form.Item>
              </Form>

              <Divider
                orientation="left"
                style={{ fontSize: 13, color: "#888" }}
              >
                Current Categories
              </Divider>

              <Space wrap>
                {productCategories.map((cat) => (
                  <Tag
                    key={cat.value}
                    closable={!cat.isDefault}
                    onClose={() => handleDeleteCategory(cat.value)}
                    closeIcon={
                      !cat.isDefault ? (
                        <DeleteOutlined
                          style={{ fontSize: 11, marginLeft: 4 }}
                        />
                      ) : null
                    }
                    style={{
                      fontSize: 14,
                      padding: "5px 12px",
                      borderRadius: 8,
                      background: cat.isDefault ? "#f5f5f5" : "#fce4ec",
                      border: cat.isDefault
                        ? "1px solid #d9d9d9"
                        : `1px solid ${BRAND}55`,
                      color: cat.isDefault ? "#444" : BRAND,
                      cursor: "default",
                    }}
                  >
                    {cat.label}
                  </Tag>
                ))}
              </Space>

              <Text
                type="secondary"
                style={{ display: "block", marginTop: 16, fontSize: 12 }}
              >
                * Default categories (grey) cannot be deleted. Custom categories
                (pink) can be removed. Changes apply immediately to the Product
                Type dropdown above.
              </Text>
            </>
          )}
        </Card>
      </PageShell>
    </AppLayout>
  );
}
