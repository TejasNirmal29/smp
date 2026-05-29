import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Form, Input, Select, Button, Card, Row, Col, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;

const BRAND = "#701a40";
const ACCENT = "#8e44ad";

export default function AddCustomer() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const cp = useCompanyPath();

  const onFinish = (values) => {
    console.log("New customer:", values);

    message.success(`${values.companyName} added successfully!`);

    form.resetFields();
    navigate(cp("/manager/customers"));
  };

  return (
    <AppLayout>
      <PageShell
        title="Add Customer"
        subtitle="Register a new customer"
        backPath={cp("/manager/customers")}
        accentColor={ACCENT}
      >
        <Card
          bordered={false}
          style={{
            maxWidth: 720,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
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
              {/* Company Name */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Company Name"
                  name="companyName"
                  rules={[{ required: true, message: "Enter company name" }]}
                >
                  <Input size="large" placeholder="Company full name" />
                </Form.Item>
              </Col>

              {/* POC Name */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="POC Name"
                  name="pocName"
                  rules={[{ required: true, message: "Enter POC name" }]}
                >
                  <Input size="large" placeholder="Point of Contact name" />
                </Form.Item>
              </Col>

              {/* Contact Number */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Contact Number"
                  name="contact"
                  rules={[
                    { required: true, message: "Contact number required" },
                    {
                      pattern: /^[0-9]{10}$/,
                      message: "Enter valid 10-digit number",
                    },
                  ]}
                >
                  <Input
                    size="large"
                    maxLength={10}
                    placeholder="10-digit phone number"
                  />
                </Form.Item>
              </Col>

              {/* POC Email */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="POC Email"
                  name="pocEmail"
                  rules={[
                    { required: true, message: "Email required" },
                    { type: "email", message: "Enter valid email" },
                  ]}
                >
                  <Input size="large" placeholder="poc@company.com" />
                </Form.Item>
              </Col>

              {/* City */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="City"
                  name="city"
                  rules={[{ required: true, message: "City required" }]}
                >
                  <Input size="large" placeholder="Company city" />
                </Form.Item>
              </Col>

              {/* Company Type */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Company Category"
                  name="category"
                  initialValue="IT Services"
                  rules={[{ required: true }]}
                >
                  <Select size="large">
                    <Option value="IT Services">IT Services</Option>
                    <Option value="Software Development">
                      Software Development
                    </Option>
                    <Option value="IT Infrastructure">IT Infrastructure</Option>
                    <Option value="Consulting">Consulting</Option>
                    <Option value="Other">Other</Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Address */}

              <Col xs={24}>
                <Form.Item
                  label="Company Address"
                  name="address"
                  rules={[{ required: true, message: "Address required" }]}
                >
                  <Input.TextArea rows={3} placeholder="Full company address" />
                </Form.Item>
              </Col>
            </Row>

            {/* Buttons */}

            <Row gutter={12} style={{ marginTop: 10 }}>
              <Col xs={24} md={8}>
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
                  }}
                >
                  Save Customer
                </Button>
              </Col>

              <Col xs={24} md={4}>
                <Button
                  size="large"
                  block
                  onClick={() => navigate(cp("/manager/customers"))}
                  style={{
                    borderRadius: 10,
                    height: 46,
                  }}
                >
                  Cancel
                </Button>
              </Col>
            </Row>
          </Form>
        </Card>
      </PageShell>
    </AppLayout>
  );
}
