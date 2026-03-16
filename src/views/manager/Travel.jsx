import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Card,
  Typography,
  Flex,
  Row,
  Col,
  Statistic,
  message,
  Divider,
  Tag,
} from "antd";
import { PlusOutlined, SettingOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { Text, Title } = Typography;
const BRAND = "#701a40";

const TECHNICIANS = [
  "Arjun Sharma",
  "Vijay Patil",
  "Ravi Mehta",
  "Suresh Kumar",
];

const MOCK_LOGS = [
  {
    id: 1,
    date: "2026-03-14",
    technician: "Arjun Sharma",
    fromLocation: "Office",
    toLocation: "TCS HQ",
    pickupKm: 12,
    dropKm: 12,
    totalKm: 24,
    ratePerKm: 8,
    amount: 192,
    status: "Paid",
  },
  {
    id: 2,
    date: "2026-03-15",
    technician: "Vijay Patil",
    fromLocation: "Office",
    toLocation: "Infosys Pune",
    pickupKm: 18,
    dropKm: 18,
    totalKm: 36,
    ratePerKm: 8,
    amount: 288,
    status: "Pending",
  },
  {
    id: 3,
    date: "2026-03-16",
    technician: "Ravi Mehta",
    fromLocation: "Office",
    toLocation: "HCL Noida",
    pickupKm: 22,
    dropKm: 22,
    totalKm: 44,
    ratePerKm: 8,
    amount: 352,
    status: "Pending",
  },
  {
    id: 4,
    date: "2026-03-16",
    technician: "Arjun Sharma",
    fromLocation: "TCS HQ",
    toLocation: "Wipro Hyd",
    pickupKm: 30,
    dropKm: 30,
    totalKm: 60,
    ratePerKm: 8,
    amount: 480,
    status: "Pending",
  },
];

export default function Travel({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const [logs, setLogs] = useState(MOCK_LOGS);
  const [ratePerKm, setRatePerKm] = useState(8);
  const [logModal, setLogModal] = useState(false);
  const [rateModal, setRateModal] = useState(false);
  const [logForm] = Form.useForm();
  const [rateForm] = Form.useForm();

  const totalPending = logs
    .filter((l) => l.status === "Pending")
    .reduce((s, l) => s + l.amount, 0);
  const totalPaid = logs
    .filter((l) => l.status === "Paid")
    .reduce((s, l) => s + l.amount, 0);

  const handleLogSubmit = (values) => {
    const totalKm = (values.pickupKm || 0) + (values.dropKm || 0);
    const amount = totalKm * ratePerKm;
    const rec = {
      ...values,
      id: logs.length + 1,
      date: dayjs().format("YYYY-MM-DD"),
      totalKm,
      ratePerKm,
      amount,
      status: "Pending",
    };
    setLogs((p) => [...p, rec]);
    message.success(`Travel logged — ₹${amount} calculated`);
    setLogModal(false);
    logForm.resetFields();
  };

  const handleRateSave = (values) => {
    setRatePerKm(values.rate);
    message.success(`Rate updated to ₹${values.rate}/km`);
    setRateModal(false);
  };

  const markPaid = (id) => {
    setLogs((p) => p.map((l) => (l.id === id ? { ...l, status: "Paid" } : l)));
    message.success("Marked as paid");
  };

  const columns = [
    { title: "Sr", dataIndex: "id", width: 50 },
    {
      title: "Date",
      dataIndex: "date",
      width: 100,
      render: (d) => dayjs(d).format("DD/MM/YY"),
    },
    { title: "Technician", dataIndex: "technician", width: 140 },
    { title: "From", dataIndex: "fromLocation", width: 130 },
    { title: "To", dataIndex: "toLocation", width: 150 },
    { title: "Pickup Km", dataIndex: "pickupKm", width: 90, align: "center" },
    { title: "Drop Km", dataIndex: "dropKm", width: 80, align: "center" },
    {
      title: "Total Km",
      dataIndex: "totalKm",
      width: 85,
      align: "center",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Rate/Km",
      dataIndex: "ratePerKm",
      width: 85,
      align: "center",
      render: (v) => `₹${v}`,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      width: 100,
      align: "center",
      render: (v) => (
        <Text strong style={{ color: BRAND }}>
          ₹{v}
        </Text>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 100,
      render: (s, rec) => (
        <Flex align="center" gap={6}>
          <Tag color={s === "Paid" ? "green" : "orange"}>{s}</Tag>
          {resolvedRole === "manager" && s === "Pending" && (
            <Button
              size="small"
              type="link"
              style={{ color: BRAND, padding: 0 }}
              onClick={() => markPaid(rec.id)}
            >
              Mark Paid
            </Button>
          )}
        </Flex>
      ),
    },
  ];

  const backPath =
    resolvedRole === "manager" ? cp("/manager/home") : cp("/technician/home");

  return (
    <AppLayout>
      <PageShell
        title="Travel Expenses"
        subtitle="Log km travelled — auto-calculate payout"
        backPath={backPath}
        accentColor="#2471a3"
      >
        {/* Summary cards */}
        <Row
          gutter={16}
          style={{ marginBottom: 20, width: "100%", maxWidth: 800 }}
        >
          <Col xs={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                textAlign: "center",
              }}
            >
              <Statistic
                title="Rate per Km"
                value={`₹${ratePerKm}`}
                valueStyle={{ color: BRAND }}
              />
            </Card>
          </Col>
          <Col xs={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                textAlign: "center",
              }}
            >
              <Statistic
                title="Pending Payout"
                value={`₹${totalPending}`}
                valueStyle={{ color: "#e67e22" }}
              />
            </Card>
          </Col>
          <Col xs={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 12,
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                textAlign: "center",
              }}
            >
              <Statistic
                title="Total Paid"
                value={`₹${totalPaid}`}
                valueStyle={{ color: "#27ae60" }}
              />
            </Card>
          </Col>
        </Row>

        <Card
          bordered={false}
          style={{
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          <Flex
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={12}
            style={{ marginBottom: 16 }}
          >
            <Title level={5} style={{ margin: 0 }}>
              Travel Log
            </Title>
            <Flex gap={8}>
              {resolvedRole === "manager" && (
                <Button
                  icon={<SettingOutlined />}
                  onClick={() => {
                    rateForm.setFieldsValue({ rate: ratePerKm });
                    setRateModal(true);
                  }}
                >
                  Set Rate (₹{ratePerKm}/km)
                </Button>
              )}
              <Button
                type="primary"
                icon={<PlusOutlined />}
                style={{ background: BRAND, borderColor: BRAND }}
                onClick={() => setLogModal(true)}
              >
                Log Travel
              </Button>
            </Flex>
          </Flex>

          <Table
            dataSource={
              resolvedRole === "technician"
                ? logs.filter((l) => l.technician === (user?.name || ""))
                : logs
            }
            columns={columns}
            rowKey="id"
            size="small"
            scroll={{ x: 1100 }}
            pagination={{ pageSize: 10 }}
          />
        </Card>

        {/* Log Travel Modal */}
        <Modal
          title="Log Travel"
          open={logModal}
          onOk={() => logForm.submit()}
          onCancel={() => {
            setLogModal(false);
            logForm.resetFields();
          }}
          okText="Log"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          destroyOnClose
        >
          <Form
            form={logForm}
            layout="vertical"
            onFinish={handleLogSubmit}
            style={{ marginTop: 12 }}
          >
            {resolvedRole === "manager" && (
              <Form.Item
                label="Technician"
                name="technician"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select technician">
                  {TECHNICIANS.map((t) => (
                    <Option key={t} value={t}>
                      {t}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            )}
            <Form.Item
              label="From Location"
              name="fromLocation"
              rules={[{ required: true }]}
            >
              <Input placeholder="Starting point" />
            </Form.Item>
            <Form.Item
              label="To Location"
              name="toLocation"
              rules={[{ required: true }]}
            >
              <Input placeholder="Destination" />
            </Form.Item>
            <Row gutter={16}>
              <Col xs={12}>
                <Form.Item
                  label="Pickup Km (one way)"
                  name="pickupKm"
                  rules={[{ required: true }]}
                >
                  <InputNumber
                    min={0}
                    style={{ width: "100%" }}
                    placeholder="km"
                  />
                </Form.Item>
              </Col>
              <Col xs={12}>
                <Form.Item
                  label="Drop Km (one way)"
                  name="dropKm"
                  rules={[{ required: true }]}
                >
                  <InputNumber
                    min={0}
                    style={{ width: "100%" }}
                    placeholder="km"
                  />
                </Form.Item>
              </Col>
            </Row>
            <Card
              size="small"
              style={{ background: "#fafafa", borderRadius: 8 }}
            >
              <Text type="secondary" style={{ fontSize: 12 }}>
                Total km = Pickup + Drop · Amount = Total km × ₹{ratePerKm}/km
              </Text>
            </Card>
          </Form>
        </Modal>

        {/* Set Rate Modal — manager only */}
        {resolvedRole === "manager" && (
          <Modal
            title="Set Travel Rate"
            open={rateModal}
            onOk={() => rateForm.submit()}
            onCancel={() => setRateModal(false)}
            okText="Save"
            okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
            destroyOnClose
          >
            <Form
              form={rateForm}
              layout="vertical"
              onFinish={handleRateSave}
              style={{ marginTop: 12 }}
            >
              <Form.Item
                label="Rate per Km (₹)"
                name="rate"
                rules={[{ required: true }]}
              >
                <InputNumber
                  min={1}
                  max={100}
                  style={{ width: "100%" }}
                  placeholder="e.g. 8"
                />
              </Form.Item>
              <Text type="secondary" style={{ fontSize: 12 }}>
                This rate applies to all future travel logs. Existing logs are
                not affected.
              </Text>
            </Form>
          </Modal>
        )}
      </PageShell>
    </AppLayout>
  );
}
