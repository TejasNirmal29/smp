import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Flex,
  Steps,
  Tag,
  Timeline,
  Divider,
  Result,
  message,
} from "antd";
import {
  SearchOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  SyncOutlined,
  UserOutlined,
  ToolOutlined,
  FileTextOutlined,
  PhoneOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";

const { Text, Title, Paragraph } = Typography;
const BRAND = "#701a40";
const DARK = "#5a1430";
const GOLD = "#f5b041";

/* ── Mock ticket data keyed by ticket ID ─────────────────── */
const TICKETS = {
  "IGI-2026-001": {
    id: "IGI-2026-001",
    customer: "Tata Consultancy Services",
    poc: "Rajesh Singh",
    phone: "9876543210",
    product: "Server",
    issue: "Server not booting after power failure",
    priority: "High",
    status: "Done",
    createdAt: "2026-03-10 09:15",
    technician: "Arjun Sharma",
    address: "Nariman Point, Mumbai",
    history: [
      {
        stage: "Call Created",
        time: "2026-03-10 09:15",
        by: "Manager",
        note: "Call logged by manager. Issue: server not booting.",
      },
      {
        stage: "Assigned",
        time: "2026-03-10 09:45",
        by: "Manager",
        note: "Assigned to Arjun Sharma.",
      },
      {
        stage: "Technician Reached",
        time: "2026-03-10 11:30",
        by: "Arjun Sharma",
        note: "Reached client site. Started diagnosis.",
      },
      {
        stage: "Partially Done",
        time: "2026-03-10 14:00",
        by: "Arjun Sharma",
        note: "Replaced SMPS. Server boots but RAID array shows degraded.",
      },
      {
        stage: "Done",
        time: "2026-03-11 10:30",
        by: "Arjun Sharma",
        note: "RAID rebuilt. Server fully operational. Proof photos uploaded.",
      },
    ],
  },
  "IGI-2026-002": {
    id: "IGI-2026-002",
    customer: "Infosys Limited",
    poc: "Priya Mehta",
    phone: "9123456789",
    product: "Firewall",
    issue: "Firewall blocking internal traffic after firmware update",
    priority: "Urgent",
    status: "Partially Done",
    createdAt: "2026-03-15 14:20",
    technician: "Vijay Patil",
    address: "Electronic City, Bangalore",
    history: [
      {
        stage: "Call Created",
        time: "2026-03-15 14:20",
        by: "Manager",
        note: "Urgent call raised. Firewall blocking all internal traffic.",
      },
      {
        stage: "Assigned",
        time: "2026-03-15 14:35",
        by: "Manager",
        note: "Assigned to Vijay Patil. Priority: Urgent.",
      },
      {
        stage: "Technician Reached",
        time: "2026-03-15 16:00",
        by: "Vijay Patil",
        note: "On-site. Rolling back firmware. Some rules restored.",
      },
      {
        stage: "Partially Done",
        time: "2026-03-15 18:30",
        by: "Vijay Patil",
        note: "Internal traffic restored. VPN rules still being reconfigured.",
      },
    ],
  },
  "IGI-2026-003": {
    id: "IGI-2026-003",
    customer: "Wipro Technologies",
    poc: "Amit Verma",
    phone: "9988776655",
    product: "Laptop",
    issue: "Laptop display flickering and shutting down randomly",
    priority: "Normal",
    status: "Pending",
    createdAt: "2026-03-16 10:05",
    technician: "Ravi Mehta",
    address: "Gachibowli, Hyderabad",
    history: [
      {
        stage: "Call Created",
        time: "2026-03-16 10:05",
        by: "Manager",
        note: "Call logged. Laptop display issue reported.",
      },
      {
        stage: "Assigned",
        time: "2026-03-16 10:30",
        by: "Manager",
        note: "Assigned to Ravi Mehta.",
      },
    ],
  },
};

/* ── Stage config ────────────────────────────────────────── */
const ALL_STAGES = [
  { key: "Call Created", icon: <FileTextOutlined />, color: "#8e44ad" },
  { key: "Assigned", icon: <UserOutlined />, color: "#2980b9" },
  { key: "Technician Reached", icon: <PhoneOutlined />, color: "#16a085" },
  { key: "Partially Done", icon: <SyncOutlined />, color: "#e67e22" },
  { key: "Done", icon: <CheckSquareOutlined />, color: "#27ae60" },
];

const STATUS_COLOR = {
  Pending: "orange",
  "Partially Done": "blue",
  Done: "green",
};
const PRIORITY_COLOR = {
  Low: "default",
  Normal: "blue",
  High: "orange",
  Urgent: "red",
};

function stageIndex(history) {
  const last = history[history.length - 1]?.stage;
  const idx = ALL_STAGES.findIndex((s) => s.key === last);
  return idx === -1 ? 0 : idx;
}

/* ── Ticket Result Card ──────────────────────────────────── */
function TicketResult({ ticket }) {
  const currentStep = stageIndex(ticket.history);

  return (
    <Flex vertical gap={20} style={{ width: "100%", maxWidth: 700 }}>
      {/* Summary card */}
      <Card
        bordered={false}
        style={{
          borderRadius: 16,
          boxShadow: "0 4px 24px rgba(0,0,0,0.09)",
          border: `1px solid ${BRAND}22`,
        }}
      >
        <Flex justify="space-between" align="flex-start" wrap="wrap" gap={12}>
          <div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Ticket ID
            </Text>
            <Title level={4} style={{ margin: "2px 0 6px", color: BRAND }}>
              {ticket.id}
            </Title>
            <Flex gap={8} wrap="wrap">
              <Tag color={STATUS_COLOR[ticket.status]}>{ticket.status}</Tag>
              <Tag color={PRIORITY_COLOR[ticket.priority]}>
                {ticket.priority} Priority
              </Tag>
              <Tag>{ticket.product}</Tag>
            </Flex>
          </div>
          <Flex vertical align="flex-end" gap={4}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Created
            </Text>
            <Text strong style={{ fontSize: 13 }}>
              {ticket.createdAt}
            </Text>
          </Flex>
        </Flex>

        <Divider style={{ margin: "16px 0" }} />

        <Flex wrap="wrap" gap={24}>
          <div>
            <Text type="secondary" style={{ fontSize: 11 }}>
              Customer
            </Text>
            <Text strong style={{ display: "block" }}>
              {ticket.customer}
            </Text>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 11 }}>
              Point of Contact
            </Text>
            <Text strong style={{ display: "block" }}>
              {ticket.poc} · {ticket.phone}
            </Text>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 11 }}>
              Assigned Technician
            </Text>
            <Text strong style={{ display: "block" }}>
              {ticket.technician}
            </Text>
          </div>
          <div>
            <Text type="secondary" style={{ fontSize: 11 }}>
              Location
            </Text>
            <Text strong style={{ display: "block" }}>
              {ticket.address}
            </Text>
          </div>
        </Flex>

        <Divider style={{ margin: "16px 0" }} />
        <Text type="secondary" style={{ fontSize: 11 }}>
          Issue Reported
        </Text>
        <Paragraph style={{ margin: "4px 0 0", color: "#333" }}>
          {ticket.issue}
        </Paragraph>
      </Card>

      {/* Progress steps */}
      <Card
        bordered={false}
        style={{ borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.09)" }}
      >
        <Title level={5} style={{ marginBottom: 20 }}>
          Call Progress
        </Title>
        <Steps
          current={currentStep}
          size="small"
          style={{ marginBottom: 8 }}
          items={ALL_STAGES.map((s, i) => ({
            title: <Text style={{ fontSize: 12 }}>{s.key}</Text>,
            icon:
              i <= currentStep ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: i === currentStep ? s.color : "#52c41a",
                    color: "#fff",
                    fontSize: 12,
                  }}
                >
                  {s.icon}
                </span>
              ) : undefined,
            status:
              i < currentStep
                ? "finish"
                : i === currentStep
                  ? "process"
                  : "wait",
          }))}
        />
      </Card>

      {/* Timeline of updates */}
      <Card
        bordered={false}
        style={{ borderRadius: 16, boxShadow: "0 4px 24px rgba(0,0,0,0.09)" }}
      >
        <Title level={5} style={{ marginBottom: 20 }}>
          Activity Timeline
        </Title>
        <Timeline
          items={ticket.history.map((h, i) => ({
            color: i === ticket.history.length - 1 ? BRAND : "#52c41a",
            dot:
              i === ticket.history.length - 1 ? (
                <ClockCircleOutlined style={{ color: BRAND }} />
              ) : (
                <CheckCircleOutlined style={{ color: "#52c41a" }} />
              ),
            children: (
              <div style={{ paddingBottom: 4 }}>
                <Flex align="center" gap={8} wrap="wrap">
                  <Text strong style={{ fontSize: 13 }}>
                    {h.stage}
                  </Text>
                  <Tag style={{ fontSize: 11, margin: 0 }}>{h.by}</Tag>
                </Flex>
                <Text
                  type="secondary"
                  style={{ fontSize: 11, display: "block", marginBottom: 4 }}
                >
                  {h.time}
                </Text>
                <Text style={{ fontSize: 13, color: "#444" }}>{h.note}</Text>
              </div>
            ),
          }))}
        />
      </Card>
    </Flex>
  );
}

/* ── Main page ───────────────────────────────────────────── */
export default function TrackTicket() {
  const [form] = Form.useForm();
  const [ticket, setTicket] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);

  const onSearch = ({ ticketId }) => {
    const id = ticketId.trim().toUpperCase();
    const rec = TICKETS[id];
    setSearched(true);
    if (rec) {
      setTicket(rec);
      setNotFound(false);
    } else {
      setTicket(null);
      setNotFound(true);
    }
  };

  const reset = () => {
    setTicket(null);
    setNotFound(false);
    setSearched(false);
    form.resetFields();
  };

  /* Demo quick-fill */
  const DEMOS = [
    { id: "IGI-2026-001", label: "Done", color: "green" },
    { id: "IGI-2026-002", label: "Partially Done", color: "blue" },
    { id: "IGI-2026-003", label: "Pending", color: "orange" },
  ];

  return (
    <Flex
      vertical
      align="center"
      style={{
        minHeight: "100dvh",
        background: "#ffffff",
        padding: "52px 16px 60px",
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

            boxShadow: `0 4px 16px ${BRAND}33`,
            marginBottom: 20,
          }}
        >
          I
        </Flex>
        <Title
          level={2}
          style={{
            color: "#111",
            fontWeight: 700,
            margin: "0 0 10px",
            fontSize: 26,
          }}
        >
          Track Your Service Call
        </Title>
        <Text style={{ color: "#555", fontSize: 15, lineHeight: 1.6 }}>
          Enter your ticket ID to see real-time status and progress of your
          service request.
        </Text>
      </Flex>

      {/* Search card */}
      <Card
        bordered={false}
        style={{
          maxWidth: 500,
          width: "100%",
          borderRadius: 20,
          boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
          border: "1px solid #ebebeb",
          marginBottom: 28,
        }}
      >
        <Form
          form={form}
          onFinish={onSearch}
          layout="vertical"
          requiredMark={false}
        >
          <Form.Item
            name="ticketId"
            rules={[{ required: true, message: "Please enter your ticket ID" }]}
            style={{ marginBottom: 12 }}
          >
            <Input
              size="large"
              placeholder="e.g. IGI-2026-001"
              prefix={<SearchOutlined style={{ color: "#bbb" }} />}
              style={{
                borderRadius: 10,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                fontWeight: 600,
              }}
              onChange={(e) => {
                e.target.value = e.target.value.toUpperCase();
              }}
            />
          </Form.Item>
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
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            Track Ticket
          </Button>
        </Form>

        {/* Demo links */}
        <Divider style={{ margin: "16px 0 12px" }}>
          <Text
            type="secondary"
            style={{
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Try a demo ticket
          </Text>
        </Divider>
        <Flex justify="center" gap={10} wrap="wrap">
          {DEMOS.map((d) => (
            <Tag
              key={d.id}
              color={d.color}
              style={{
                cursor: "pointer",
                fontSize: 12,
                padding: "4px 12px",
                borderRadius: 8,
              }}
              onClick={() => {
                form.setFieldsValue({ ticketId: d.id });
                onSearch({ ticketId: d.id });
              }}
            >
              {d.id} — {d.label}
            </Tag>
          ))}
        </Flex>
      </Card>

      {/* Not found */}
      {notFound && (
        <Card
          bordered={false}
          style={{
            maxWidth: 460,
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
            marginBottom: 24,
          }}
        >
          <Result
            status="warning"
            title="Ticket Not Found"
            subTitle={`No ticket found for the ID you entered. Please check and try again.`}
            extra={
              <Button
                style={{ borderColor: BRAND, color: BRAND }}
                onClick={reset}
              >
                Try Again
              </Button>
            }
          />
        </Card>
      )}

      {/* Ticket result */}
      {ticket && (
        <>
          <TicketResult ticket={ticket} />
          <Button
            style={{ marginTop: 24, borderColor: BRAND, color: BRAND }}
            onClick={reset}
          >
            Track Another Ticket
          </Button>
        </>
      )}

      {/* Footer */}
      <Flex align="center" gap={8} style={{ marginTop: 40 }}>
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
