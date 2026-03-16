import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Tag,
  Button,
  Input,
  Space,
  Select,
  Modal,
  Form,
  Upload,
  message,
  Typography,
  Flex,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  CheckCircleOutlined,
  InboxOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;
const { TextArea } = Input;
const { Text } = Typography;
const { Dragger } = Upload;

const BRAND = "#701a40";
const BLUE = "#0277bd";

/* ── 3 states only ───────────────────────────────────────────────────────── */
const STATUS_COLOR = {
  Pending: "orange",
  "Partially Done": "blue",
  Done: "green",
};

const PRIORITY_COLOR = {
  Low: "blue",
  Normal: "default",
  High: "orange",
  Urgent: "red",
};

const INITIAL_DATA = [
  {
    id: 1,
    customer: "Tata Consultancy Services (TCS)",
    phone: "9876543210",
    issue: "Laptop screen flickering - Multiple units",
    product: "Laptop",
    status: "Pending",
    date: "2026-03-10",
    priority: "High",
  },
  {
    id: 2,
    customer: "Infosys Limited",
    phone: "9123456789",
    issue: "Desktop won't boot - Critical workstation",
    product: "Desktop",
    status: "Partially Done",
    date: "2026-03-11",
    priority: "Normal",
  },
  {
    id: 3,
    customer: "Wipro Technologies",
    phone: "9871234560",
    issue: "Network switch malfunction - Data center",
    product: "Switches",
    status: "Pending",
    date: "2026-03-12",
    priority: "Urgent",
  },
  {
    id: 4,
    customer: "HCL Technologies",
    phone: "9988776655",
    issue: "Server overheating - Need cooling check",
    product: "Server",
    status: "Done",
    date: "2026-03-09",
    priority: "Normal",
  },
  {
    id: 5,
    customer: "Tech Mahindra Limited",
    phone: "9765432109",
    issue: "Firewall configuration - Security update",
    product: "Firewall",
    status: "Pending",
    date: "2026-03-08",
    priority: "Low",
  },
  {
    id: 6,
    customer: "Accenture India",
    phone: "9112345678",
    issue: "Storage array issue - Raid rebuild needed",
    product: "Storage",
    status: "Pending",
    date: "2026-03-07",
    priority: "Urgent",
  },
  {
    id: 7,
    customer: "IBM India Pvt Ltd",
    phone: "9654321098",
    issue: "Workstation performance - Memory upgrade",
    product: "Workstation",
    status: "Done",
    date: "2026-03-06",
    priority: "Normal",
  },
  {
    id: 8,
    customer: "Cognizant Technology",
    phone: "9223344556",
    issue: "Laptop battery replacement - 5 units",
    product: "Laptop",
    status: "Pending",
    date: "2026-03-05",
    priority: "Low",
  },
];

const STATUS_OPTIONS = [
  { value: "Pending", label: "Pending", color: "orange" },
  { value: "Partially Done", label: "Partially Done", color: "blue" },
  { value: "Done", label: "Done", color: "green" },
];

export default function TechAllCalls() {
  const navigate = useNavigate();
  const cp = useCompanyPath();

  const [data, setData] = useState(INITIAL_DATA);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Pending"); // default Pending
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCall, setSelectedCall] = useState(null);
  const [fileList, setFileList] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm();

  /* ── Filter ─────────────────────────────────────────────────────────────── */
  const filtered = data.filter((r) => {
    const matchSearch =
      !search ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.issue.toLowerCase().includes(search.toLowerCase()) ||
      r.phone.includes(search);
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const countFor = (key) =>
    key === "All" ? data.length : data.filter((r) => r.status === key).length;

  /* ── Modal open / close ─────────────────────────────────────────────────── */
  const openModal = (record) => {
    setSelectedCall(record);
    setFileList([]);
    form.resetFields();
    // pre-fill status with current call status
    form.setFieldsValue({ callStatus: record.status });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    form.resetFields();
    setFileList([]);
    setSelectedCall(null);
  };

  /* ── Submit ─────────────────────────────────────────────────────────────── */
  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (fileList.length === 0) {
        message.error("Please upload at least one resolution image.");
        return;
      }
      setSubmitting(true);
      setTimeout(() => {
        setData((prev) =>
          prev.map((r) =>
            r.id === selectedCall.id ? { ...r, status: values.callStatus } : r,
          ),
        );
        message.success(
          `Call #${selectedCall.id} updated to "${values.callStatus}".`,
        );
        setSubmitting(false);
        closeModal();
      }, 400);
    });
  };

  /* ── Upload ─────────────────────────────────────────────────────────────── */
  const uploadProps = {
    accept: "image/*",
    fileList,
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

  /* ── Columns ────────────────────────────────────────────────────────────── */
  const COLUMNS = [
    { title: "#", dataIndex: "id", key: "id", width: 50 },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      render: (v) => <strong>{v}</strong>,
    },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Issue", dataIndex: "issue", key: "issue" },
    { title: "Category", dataIndex: "product", key: "product" },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      render: (p) => <Tag color={PRIORITY_COLOR[p]}>{p}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (s) => <Tag color={STATUS_COLOR[s]}>{s}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 130,
      render: (_, row) =>
        statusFilter === "Done" ? (
          <Text type="success" style={{ fontWeight: 500 }}>
            Call Closed
          </Text>
        ) : (
          <Button
            size="small"
            icon={<CheckCircleOutlined />}
            onClick={() => openModal(row)}
            style={{
              background: BRAND,
              borderColor: BRAND,
              color: "#fff",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            Close Call
          </Button>
        ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="My Calls"
        subtitle="All calls assigned to you"
        backPath={cp("/technician/home")}
        accentColor="#4fc3f7"
      >
        {/* ── Toolbar ───────────────────────────────────────────────────── */}
        <Flex
          justify="space-between"
          align="center"
          wrap="wrap"
          gap={12}
          style={{ marginBottom: 20 }}
        >
          <Space wrap>
            <Input
              prefix={<SearchOutlined style={{ color: "#aaa" }} />}
              placeholder="Search customer, issue or phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
              style={{ width: 250 }}
            />

            {/* Status filter — 3 states + All, default Pending */}
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 200 }}
            >
              <Option value="All">
                <Flex justify="space-between" align="center">
                  <Text style={{ fontWeight: 500 }}>All Calls</Text>
                  <Tag style={{ margin: 0, fontSize: 11 }}>
                    {countFor("All")}
                  </Tag>
                </Flex>
              </Option>
              {STATUS_OPTIONS.map((opt) => (
                <Option key={opt.value} value={opt.value}>
                  <Flex justify="space-between" align="center">
                    <Tag color={opt.color} style={{ margin: 0 }}>
                      {opt.label}
                    </Tag>
                    <Tag style={{ margin: 0, fontSize: 11 }}>
                      {countFor(opt.value)}
                    </Tag>
                  </Flex>
                </Option>
              ))}
            </Select>
          </Space>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate(cp("/technician/add-call"))}
            style={{ background: BLUE, borderColor: BLUE, borderRadius: 8 }}
          >
            Add Call
          </Button>
        </Flex>

        {/* ── Table ─────────────────────────────────────────────────────── */}
        <Table
          dataSource={filtered}
          columns={COLUMNS}
          rowKey="id"
          scroll={{ x: 800 }}
          style={{ borderRadius: 12, background: "#fff" }}
          pagination={{ pageSize: 8, showSizeChanger: false }}
          locale={{
            emptyText:
              statusFilter === "All"
                ? "No calls found."
                : `No "${statusFilter}" calls.`,
          }}
        />

        {/* ── Close Call Modal ───────────────────────────────────────────── */}
        <Modal
          title={
            <Flex align="center" gap={8}>
              <CheckCircleOutlined style={{ color: BRAND, fontSize: 16 }} />
              <span style={{ fontWeight: 700, fontSize: 15 }}>
                Close Call #{selectedCall?.id}
                {selectedCall ? ` — ${selectedCall.customer}` : ""}
              </span>
            </Flex>
          }
          open={modalOpen}
          onOk={handleSubmit}
          onCancel={closeModal}
          okText="Close this Call"
          cancelText="Cancel"
          confirmLoading={submitting}
          okButtonProps={{
            style: { background: BRAND, borderColor: BRAND, fontWeight: 600 },
          }}
          destroyOnClose
          width={580}
        >
          {/* Call snapshot */}
          {selectedCall && (
            <Flex
              gap={16}
              wrap="wrap"
              style={{
                background: "#fafafa",
                border: "1px solid #eee",
                borderRadius: 10,
                padding: "10px 16px",
                marginBottom: 20,
              }}
            >
              <Text style={{ fontSize: 13 }}>
                <b>Issue reported:</b> {selectedCall.issue}
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Category:</b> {selectedCall.product}
              </Text>

              <Text style={{ fontSize: 13 }}>
                <b>Priority:</b>{" "}
                <Tag color={PRIORITY_COLOR[selectedCall.priority]}>
                  {selectedCall.priority}
                </Tag>
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Current status:</b>{" "}
                <Tag color={STATUS_COLOR[selectedCall.status]}>
                  {selectedCall.status}
                </Tag>
              </Text>
            </Flex>
          )}

          <Form form={form} layout="vertical" requiredMark>
            {/* Call Outcome */}
            <Form.Item
              label="Call Outcome"
              name="callStatus"
              rules={[{ required: true, message: "Please select an outcome" }]}
              extra="Set to Done only when the issue is fully resolved and verified."
            >
              <Select size="large" placeholder="Select outcome">
                <Option value="Pending">🟠 Pending — not started yet</Option>
                <Option value="Partially Done">
                  🔵 Partially done — work in progress
                </Option>
                <Option value="Done">🟢 Done — issue fully resolved</Option>
              </Select>
            </Form.Item>

            {/* What was Fixed */}
            <Form.Item
              label="What Was Fixed"
              name="resolutionBrief"
              rules={[
                { required: true, message: "Please summarise what was fixed" },
              ]}
            >
              <Input
                size="large"
                placeholder="e.g. Replaced faulty RAM module, system now booting normally"
                maxLength={100}
                showCount
              />
            </Form.Item>

            {/* Full Work Notes */}
            <Form.Item
              label="Full Work Notes"
              name="resolutionDetail"
              rules={[
                { required: true, message: "Work notes are required" },
                { min: 20, message: "Minimum 20 characters required" },
              ]}
            >
              <TextArea
                rows={4}
                placeholder="e.g. Diagnosed failing RAM via memtest. Replaced 8GB DDR4 stick (slot 2). Ran boot tests — system stable. No further issues observed."
                maxLength={500}
                showCount
              />
            </Form.Item>

            {/* Proof Photos */}
            <Form.Item
              label="Proof Photos"
              required
              validateStatus={fileList.length === 0 ? "error" : ""}
              help={
                fileList.length === 0
                  ? "At least one photo is required as evidence of completion"
                  : `${fileList.length} photo${fileList.length > 1 ? "s" : ""} attached`
              }
            >
              <Dragger
                {...uploadProps}
                style={{
                  borderRadius: 10,
                  borderColor: fileList.length ? "#52c41a" : "#d9d9d9",
                }}
              >
                <p className="ant-upload-drag-icon">
                  <InboxOutlined
                    style={{
                      fontSize: 28,
                      color: fileList.length ? "#52c41a" : BRAND,
                    }}
                  />
                </p>
                <p style={{ fontWeight: 500 }}>Click or drag photos here</p>
                <p style={{ fontSize: 12, color: "#999" }}>JPG · PNG · WEBP</p>
              </Dragger>
            </Form.Item>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
