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
  DatePicker,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;

const BRAND = "#701a40";
const ACCENT = "#16a085";

export default function AddTechnician() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const cp = useCompanyPath();
  const [documentType, setDocumentType] = useState(null);

  const onFinish = (values) => {
    console.log("New technician:", values);

    message.success(`${values.name} added successfully!`);

    form.resetFields();
    setDocumentType(null);
    navigate(cp("/manager/technicians"));
  };

  const handleDocumentTypeChange = (value) => {
    setDocumentType(value);
    // Clear document-related fields when type changes
    form.setFieldsValue({
      panNumber: undefined,
      adhereNumber: undefined,
      panIssueDate: undefined,
      panExpireDate: undefined,
      adhereIssueDate: undefined,
      adhereExpireDate: undefined,
    });
  };

  return (
    <AppLayout>
      <PageShell
        title="Add Technician"
        subtitle="Register a new technician"
        backPath={cp("/manager/technicians")}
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
              {/* Name */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Full Name"
                  name="name"
                  rules={[{ required: true, message: "Enter technician name" }]}
                >
                  <Input size="large" placeholder="Technician full name" />
                </Form.Item>
              </Col>

              {/* Phone */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Phone Number"
                  name="phone"
                  rules={[
                    { required: true, message: "Phone number required" },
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

              {/* Email */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Email required" },
                    { type: "email", message: "Enter valid email" },
                  ]}
                >
                  <Input size="large" placeholder="technician@email.com" />
                </Form.Item>
              </Col>

              {/* City / Area */}

              <Col xs={24} md={12}>
                <Form.Item
                  label="City / Service Area"
                  name="city"
                  rules={[{ required: true, message: "City required" }]}
                >
                  <Input size="large" placeholder="City or service area" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Document Type"
                  name="documentType"
                  rules={[{ required: true, message: "Select document type" }]}
                >
                  <Select
                    size="large"
                    placeholder="Select Pan or Aadhaar"
                    onChange={handleDocumentTypeChange}
                  >
                    <Option value="Pan">PAN (Permanent Account Number)</Option>
                    <Option value="Adhere">Aadhaar</Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* PAN Fields - Visible only when Pan is selected */}

              {documentType === "Pan" && (
                <>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="PAN Number"
                      name="panNumber"
                      rules={[
                        { required: true, message: "PAN number required" },
                        {
                          pattern: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                          message: "Enter valid PAN format",
                        },
                      ]}
                    >
                      <Input
                        size="large"
                        placeholder="e.g., ABCDE1234F"
                        style={{ textTransform: "uppercase" }}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

   
              {documentType === "Adhere" && (
                <>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Aadhaar Number"
                      name="adhereNumber"
                      rules={[
                        { required: true, message: "Aadhaar number required" },
                        {
                          pattern: /^[0-9]{12}$/,
                          message: "Enter valid 12-digit Aadhaar number",
                        },
                      ]}
                    >
                      <Input
                        size="large"
                        maxLength={12}
                        placeholder="12-digit Aadhaar number"
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {/* Address */}

              <Col xs={24}>
                <Form.Item
                  label="Address"
                  name="address"
                  rules={[{ required: true, message: "Address required" }]}
                >
                  <Input.TextArea rows={3} placeholder="Full address" />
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
                  Save Technician
                </Button>
              </Col>

              <Col xs={24} md={4}>
                <Button
                  size="large"
                  block
                  onClick={() => navigate(cp("/manager/technicians"))}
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
