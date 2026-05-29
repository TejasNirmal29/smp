import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Row,
  Col,
  message,
  Upload,
  Typography,
  Flex,
  Select,
  DatePicker,
} from "antd";
import { InboxOutlined, CheckCircleFilled } from "@ant-design/icons";
import { useLocation } from "react-router-dom";
import {
  getVendors,
  getWarrantyClaims,
  setWarrantyClaims,
} from "@utils/appState";

const { TextArea } = Input;
const { Option } = Select;
const { Text, Title } = Typography;
const { Dragger } = Upload;

const BRAND = "#701a40";
const DARK = "#5a1430";
const GOLD = "#f5b041";

const COMPANY_MAP = {
  igi: { name: "International Gemological Institute", code: "IGI" },
  igr: { name: "Iravya Group", code: "IGR" },
  tcs: { name: "Tata Consultancy Services", code: "TCS" },
  infosys: { name: "Infosys Limited", code: "INFY" },
  wipro: { name: "Wipro Technologies", code: "WIP" },
  hcl: { name: "HCL Technologies", code: "HCL" },
  tech: { name: "Tech Mahindra Limited", code: "TML" },
};

const Req = ({ children }) => (
  <span>
    {children} <span style={{ color: "#ff4d4f", fontWeight: 700 }}>*</span>
  </span>
);

export default function ServiceRequest() {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const location = useLocation();
  const vendors = getVendors();

  /* ── Read public code/company from query string (e.g. ?code=IGI) ── */
  const search = new URLSearchParams(location.search);
  const codeParamRaw = (
    search.get("code") ||
    search.get("company") ||
    ""
  ).trim();
  let companyParam = "";
  if (codeParamRaw) {
    const cp = codeParamRaw.toLowerCase();
    // If a code like 'IGI' is passed, find its slug key in COMPANY_MAP
    const matched = Object.keys(COMPANY_MAP).find(
      (k) => COMPANY_MAP[k].code.toLowerCase() === cp,
    );
    companyParam = matched || cp;
  }
  const companyInfo = COMPANY_MAP[companyParam] || null;
  const isLocked = Boolean(companyInfo); // disable field when found

  /* Pre-fill customer code on mount / param change */
  useEffect(() => {
    if (companyInfo) {
      form.setFieldsValue({ customerCode: companyInfo.code });
    } else {
      form.setFieldsValue({ customerCode: "" });
    }
  }, [companyParam]);

  const uploadProps = {
    accept: "image/*",
    fileList,
    multiple: true,
    beforeUpload: (file) => {
      if (!file.type.startsWith("image/")) {
        message.error("Only image files are allowed.");
        return Upload.LIST_IGNORE;
      }
      setFileList((prev) => [...prev, file]);
      return false;
    },
    onRemove: (file) =>
      setFileList((prev) => prev.filter((f) => f.uid !== file.uid)),
  };

  const onFinish = (values) => {
    console.log("Service request:", { ...values, images: fileList });
    if (values.warrantyClaim === "Yes") {
      const nextClaims = [
        {
          id: Date.now(),
          ticketNo:
            values.customerCode || `REQ-${Date.now().toString().slice(-6)}`,
          serialNumber: values.serialNumber || "",
          customer: values.name,
          vendor: values.vendor || "Open vendor",
          product: values.issueBrief,
          warrantyType: values.warrantyType || "Replacement",
          status: "Open",
          filedOn: new Date().toISOString().slice(0, 10),
          expiry: values.warrantyEndDate?.format("YYYY-MM-DD") || "",
        },
        ...getWarrantyClaims(),
      ];
      setWarrantyClaims(nextClaims);
    }
    message.success("Your service request has been submitted!");
    form.resetFields();
    // Re-lock the code after reset if company is from URL
    if (companyInfo) form.setFieldsValue({ customerCode: companyInfo.code });
    setFileList([]);
    setSubmitted(true);
  };

  /* ── Success screen ─────────────────────────────────────── */
  if (submitted) {
    return (
      <Flex
        vertical
        align="center"
        justify="center"
        style={{
          minHeight: "100dvh",
          background: "#fff",
          padding: "40px 20px",
        }}
      >
        <Card
          bordered={false}
          style={{
            maxWidth: 460,
            width: "100%",
            borderRadius: 20,
            textAlign: "center",
            boxShadow: "0 8px 40px rgba(0,0,0,0.09)",
            border: "1px solid #f0f0f0",
            padding: "8px 0",
          }}
        >
          <Flex
            align="center"
            justify="center"
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "#f6ffed",
              margin: "0 auto 20px",
              fontSize: 36,
            }}
          >
            ✅
          </Flex>
          <Title level={3} style={{ color: "#111", margin: "0 0 10px" }}>
            Request Submitted!
          </Title>
          <Text style={{ color: "#666", fontSize: 14 }}>
            Our team will contact you shortly to schedule a visit.
          </Text>
          <Button
            type="primary"
            size="large"
            block
            onClick={() => setSubmitted(false)}
            style={{
              background: BRAND,
              borderColor: BRAND,
              borderRadius: 10,
              height: 46,
              fontWeight: 600,
              marginTop: 24,
            }}
          >
            Submit Another Request
          </Button>
        </Card>
      </Flex>
    );
  }

  /* ── Request form ───────────────────────────────────────── */
  return (
    <Flex
      vertical
      align="center"
      style={{
        minHeight: "100dvh",
        background: "#ffffff",
        padding: "52px 16px 48px",
      }}
    >
      {/* Header */}
      <Flex
        vertical
        align="center"
        style={{ marginBottom: 36, textAlign: "center", maxWidth: 540 }}
      >
        <Flex
          align="center"
          justify="center"
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: `radial-gradient(
        circle at 50% 0%,
        #701a40 0%,
        #2d0a1a 100%
      )`,
            fontWeight: 800,
            fontSize: 22,
            color: GOLD,
            fontFamily: "Georgia, serif",
            boxShadow: `0 4px 16px ${BRAND}33`,
            marginBottom: 20,
          }}
        >
          I
        </Flex>

        {/* Company name badge when URL has a valid company */}
        {companyInfo && (
          <Flex
            align="center"
            gap={6}
            style={{
              background: "#fff8f0",
              border: `1px solid ${BRAND}33`,
              borderRadius: 20,
              padding: "5px 14px",
              marginBottom: 14,
            }}
          >
            <CheckCircleFilled style={{ color: BRAND, fontSize: 13 }} />
            <Text style={{ color: BRAND, fontWeight: 600, fontSize: 13 }}>
              {companyInfo.name}
            </Text>
          </Flex>
        )}

        <Title
          level={2}
          style={{
            color: "#111",
            fontWeight: 700,
            margin: "0 0 10px",
            fontSize: 26,
          }}
        >
          Service Request
        </Title>
        <Text style={{ color: "#555", fontSize: 15, lineHeight: 1.6 }}>
          Fill in your details and our team will get back to you shortly.
        </Text>
        <Text style={{ color: "#999", fontSize: 12, marginTop: 10 }}>
          Fields marked{" "}
          <span style={{ color: "#ff4d4f", fontWeight: 700 }}>*</span> are
          required
        </Text>
      </Flex>

      {/* Form card */}
      <Card
        bordered={false}
        style={{
          maxWidth: 680,
          width: "100%",
          borderRadius: 20,
          boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
          border: "1px solid #ebebeb",
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          scrollToFirstError
        >
          <Row gutter={16}>
            {/* Customer Code — locked when company is from URL */}
            <Col xs={24}>
              <Form.Item
                label={<Req>Customer Code</Req>}
                name="customerCode"
                rules={[
                  { required: true, message: "Customer code is required" },
                ]}
                extra={
                  isLocked ? (
                    <Flex align="center" gap={4} style={{ marginTop: 4 }}>
                      <CheckCircleFilled
                        style={{ color: "#52c41a", fontSize: 12 }}
                      />
                      <Text style={{ fontSize: 12, color: "#52c41a" }}>
                        Auto-filled from your company link — cannot be changed
                      </Text>
                    </Flex>
                  ) : (
                    <Text style={{ fontSize: 12, color: "#aaa" }}>
                      Enter the customer code provided to you at registration
                    </Text>
                  )
                }
              >
                <Input
                  placeholder="e.g. IRA-2024-00123"
                  size="large"
                  disabled={isLocked}
                  style={{
                    fontFamily: "monospace",
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    fontWeight: 600,
                    background: isLocked ? "#f6f6f6" : undefined,
                    color: isLocked ? BRAND : undefined,
                    cursor: isLocked ? "not-allowed" : undefined,
                  }}
                />
              </Form.Item>
            </Col>

            {/* Full Name */}
            <Col xs={24} md={12}>
              <Form.Item
                label={<Req>Full Name</Req>}
                name="name"
                rules={[{ required: true, message: "Your name is required" }]}
              >
                <Input placeholder="Your full name" size="large" />
              </Form.Item>
            </Col>

            {/* Phone */}
            <Col xs={24} md={12}>
              <Form.Item
                label={<Req>Phone Number</Req>}
                name="phone"
                rules={[
                  { required: true, message: "Phone number is required" },
                  {
                    pattern: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit number",
                  },
                ]}
              >
                <Input
                  placeholder="10-digit mobile number"
                  size="large"
                  maxLength={10}
                />
              </Form.Item>
            </Col>

            {/* Email */}
            <Col xs={24} md={12}>
              <Form.Item
                label={<Req>Email Address</Req>}
                name="email"
                rules={[
                  { required: true, message: "Email is required" },
                  { type: "email", message: "Enter a valid email address" },
                ]}
              >
                <Input placeholder="your@email.com" size="large" />
              </Form.Item>
            </Col>

            {/* Issue Brief */}
            <Col xs={24} md={12}>
              <Form.Item
                label={<Req>Issue Brief</Req>}
                name="issueBrief"
                rules={[
                  { required: true, message: "Please give a short title" },
                ]}
              >
                <Input
                  placeholder="e.g. AC not cooling, fridge not cold"
                  size="large"
                  maxLength={80}
                  showCount
                />
              </Form.Item>
            </Col>

            {/* Serial Number */}
            <Col xs={24} md={12}>
              <Form.Item label="Serial Number" name="serialNumber">
                <Input placeholder="Device serial number" size="large" />
              </Form.Item>
            </Col>

            {/* Vendor */}
            <Col xs={24} md={12}>
              <Form.Item label="Vendor" name="vendor">
                <Select placeholder="Select vendor">
                  {vendors.map((vendor) => (
                    <Option key={vendor.id} value={vendor.name}>
                      {vendor.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Warranty Claim */}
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

            {/* Warranty Type */}
            <Col xs={24} md={12}>
              <Form.Item label="Warranty Type" name="warrantyType">
                <Select placeholder="Select warranty type">
                  <Option value="On-site">On-site</Option>
                  <Option value="Replacement">Replacement</Option>
                  <Option value="Carry-in">Carry-in</Option>
                </Select>
              </Form.Item>
            </Col>

            {/* Warranty End Date */}
            <Col xs={24} md={12}>
              <Form.Item label="Warranty End Date" name="warrantyEndDate">
                <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>

            {/* Description */}
            <Col xs={24}>
              <Form.Item
                label={<Req>Describe the Problem</Req>}
                name="description"
                rules={[
                  { required: true, message: "Description is required" },
                  { min: 20, message: "Please write at least 20 characters" },
                ]}
              >
                <TextArea
                  rows={4}
                  placeholder="Describe what's wrong — when it started, what you noticed, any sounds or error codes…"
                  maxLength={500}
                  showCount
                />
              </Form.Item>
            </Col>

            {/* Upload — optional */}
            <Col xs={24}>
              <Form.Item
                label={
                  <Flex gap={6} align="center">
                    <span style={{ color: "#333" }}>Upload Photos</span>
                    <Text
                      style={{ fontSize: 11, color: "#bbb", fontWeight: 400 }}
                    >
                      (optional)
                    </Text>
                  </Flex>
                }
              >
                <Dragger
                  {...uploadProps}
                  style={{
                    borderRadius: 12,
                    borderColor: fileList.length > 0 ? "#52c41a" : "#e0e0e0",
                    background: fileList.length > 0 ? "#f6ffed" : "#fafafa",
                  }}
                >
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined
                      style={{
                        color: fileList.length > 0 ? "#52c41a" : BRAND,
                        fontSize: 28,
                      }}
                    />
                  </p>
                  <p
                    style={{ color: "#444", fontWeight: 500, margin: "4px 0" }}
                  >
                    Click or drag photos here
                  </p>
                  <p style={{ color: "#bbb", fontSize: 12 }}>
                    JPG · PNG · WEBP — optional but helps our team
                  </p>
                </Dragger>
                {fileList.length > 0 && (
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#52c41a",
                      marginTop: 6,
                      display: "block",
                    }}
                  >
                    ✓ {fileList.length} photo{fileList.length > 1 ? "s" : ""}{" "}
                    attached
                  </Text>
                )}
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
              height: 50,
              fontWeight: 700,
              fontSize: 15,
              marginTop: 4,
              boxShadow: `0 4px 16px ${BRAND}33`,
            }}
          >
            Submit Request
          </Button>

          <Text
            style={{
              display: "block",
              textAlign: "center",
              color: "#ccc",
              fontSize: 12,
              marginTop: 12,
            }}
          >
            By submitting you agree to be contacted by our team.
          </Text>
        </Form>
      </Card>

      {/* Footer */}
      <Flex align="center" gap={8} style={{ marginTop: 32 }}>
        <Flex
          align="center"
          justify="center"
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: `radial-gradient(
        circle at 50% 0%,
        #701a40 0%,
        #2d0a1a 100%
      )`,
            fontWeight: 800,
            fontSize: 10,
            color: GOLD,
            fontFamily: "Georgia, serif",
          }}
        >
          I
        </Flex>
        <Text style={{ color: "#ccc", fontSize: 12 }}>
          Powered by Iravya Service Management
        </Text>
      </Flex>
    </Flex>
  );
}
