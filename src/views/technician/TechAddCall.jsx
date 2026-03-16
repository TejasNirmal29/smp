import React from "react";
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
} from "antd";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;
const { TextArea } = Input;

const BLUE = "#0277bd";

/* Mock customers - Indian IT Companies */
const customers = [
  { name: "Tata Consultancy Services (TCS)", phone: "9876543210" },
  { name: "Infosys Limited", phone: "9123456789" },
  { name: "Wipro Technologies", phone: "9988776655" },
  { name: "HCL Technologies", phone: "9765432109" },
  { name: "Tech Mahindra Limited", phone: "9112345678" },
];

export default function TechAddCall() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const cp = useCompanyPath();

  // Only auto-fill company phone; POC fields stay blank for manual entry
  const onCustomerChange = (value) => {
    const customer = customers.find((c) => c.phone === value);
    if (customer) {
      form.setFieldsValue({
        companyPhone: customer.phone,
        // Clear POC fields so user types in the actual contact
        pocName: undefined,
        pocPhone: undefined,
        pocEmail: undefined,
      });
    }
  };

  const onFinish = (values) => {
    console.log("Call Data:", values);
    message.success("Call logged successfully!");
    form.resetFields();
    navigate(cp("/technician/all-calls"));
  };

  return (
    <AppLayout>
      <PageShell
        title="Log New Call"
        subtitle="Add a new service call"
        backPath={cp("/technician/home")}
        accentColor="#4fc3f7"
      >
        <Card
          bordered={false}
          style={{
            maxWidth: 700,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
          }}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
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

              {/* ── Product ── */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Product Type"
                  name="product"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Select product" size="large">
                    <Option value="Laptop">💻 Laptop</Option>
                    <Option value="Desktop">🖥️ Desktop Workstation</Option>
                    <Option value="Workstation">⚙️ Workstation</Option>
                    <Option value="Switches">🔀 Network Switches</Option>
                    <Option value="Server">📦 Server</Option>
                    <Option value="Firewall">🛡️ Firewall</Option>
                    <Option value="Storage">💾 Storage</Option>
                    <Option value="Other">📱 Other</Option>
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
                    showCount
                    maxLength={100}
                  />
                </Form.Item>
              </Col>

              {/* ── Issue Description ── */}
              <Col xs={24}>
                <Form.Item
                  label="Issue Description"
                  name="description"
                  rules={[
                    { required: true },
                    { min: 20, message: "Minimum 20 characters" },
                  ]}
                >
                  <TextArea rows={4} showCount maxLength={500} />
                </Form.Item>
              </Col>
            </Row>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              style={{
                background: BLUE,
                borderColor: BLUE,
                borderRadius: 10,
                height: 48,
                fontWeight: 600,
                marginTop: 10,
              }}
            >
              Submit Call
            </Button>
          </Form>
        </Card>
      </PageShell>
    </AppLayout>
  );
}
