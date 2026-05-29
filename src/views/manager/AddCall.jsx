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
  DatePicker,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";
import {
  addAuditLog,
  getCategories,
  getVendors,
  getWarrantyClaims,
  setWarrantyClaims,
} from "@utils/appState";

const { Option } = Select;
const { TextArea } = Input;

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

export default function ManagerAddCall() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const cp = useCompanyPath();

  const [productCategories] = useState(getCategories());
  const vendors = getVendors();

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
    const selectedCustomer = customers.find(
      (customer) => customer.phone === values.customer,
    );
    if (values.warrantyClaim === "Yes") {
      const nextClaims = [
        {
          id: Date.now(),
          ticketNo: `TKT-${Date.now().toString().slice(-6)}`,
          serialNumber: values.serialNumber || "",
          customer: selectedCustomer?.name || values.customer,
          vendor: values.vendor || "Open vendor",
          product: values.product,
          warrantyType: values.warrantyType || "Replacement",
          status: "Open",
          filedOn: new Date().toISOString().slice(0, 10),
          expiry: values.warrantyEndDate?.format("YYYY-MM-DD") || "",
        },
        ...getWarrantyClaims(),
      ];
      setWarrantyClaims(nextClaims);
    }
    addAuditLog({
      actor: "Manager",
      role: "manager",
      action: "Added service call",
      module: "Calls",
      status: "success",
    });
    message.success("Call added successfully!");
    form.resetFields();
    navigate(cp("/manager/all-calls"));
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

              <Col xs={24} md={12}>
                <Form.Item
                  label="Serial Number"
                  name="serialNumber"
                  extra="Enter the device serial number for warranty tracking"
                >
                  <Input placeholder="SRL-LAP-1001" />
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

              <Col xs={24} md={12}>
                <Form.Item
                  label="Vendor"
                  name="vendor"
                  extra="Assign the ticket to a specific vendor when needed"
                >
                  <Select placeholder="Select vendor" allowClear>
                    {vendors.map((vendor) => (
                      <Option key={vendor.id} value={vendor.name}>
                        {vendor.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Warranty Claim"
                  name="warrantyClaim"
                  initialValue="No"
                >
                  <Select>
                    <Option value="No">No</Option>
                    <Option value="Yes">Yes</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Warranty Type" name="warrantyType">
                  <Select placeholder="Select warranty type" allowClear>
                    <Option value="On-site">On-site</Option>
                    <Option value="Replacement">Replacement</Option>
                    <Option value="Carry-in">Carry-in</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Warranty End Date" name="warrantyEndDate">
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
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
      </PageShell>
    </AppLayout>
  );
}
