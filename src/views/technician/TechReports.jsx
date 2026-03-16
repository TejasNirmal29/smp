import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Row,
  Col,
  Table,
  Tag,
  Progress,
  Flex,
  Typography,
  Avatar,
  DatePicker,
} from "antd";
import {
  CheckCircleOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  ArrowUpOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Text } = Typography;

const { RangePicker } = DatePicker;

const BLUE = "#0277bd";
const BRAND = "#701a40";
const GOLD = "#f5b041";

const MONTHLY = [
  { key: 1, month: "Jan 2026", total: 20, done: 18, partial: 1, pending: 1 },
  { key: 2, month: "Feb 2026", total: 25, done: 22, partial: 2, pending: 1 },
  { key: 3, month: "Mar 2026", total: 16, done: 12, partial: 2, pending: 2 },
];

const TOP_EQUIPMENT = [
  { equipment: "Laptop", count: 18, pct: 28 },
  { equipment: "Desktop Workstation", count: 14, pct: 22 },
  { equipment: "Server", count: 11, pct: 17 },
  { equipment: "Network Switches", count: 10, pct: 16 },
  { equipment: "Storage", count: 8, pct: 13 },
  { equipment: "Firewall", count: 4, pct: 6 },
];

/* ── KPI Card ────────────────────────────────────────────────────────────── */
function KpiCard({ title, value, sub, subUp, color, icon }) {
  return (
    <Card
      bordered={false}
      style={{
        borderRadius: 14,
        borderTop: `3px solid ${color}`,
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        height: "100%",
      }}
    >
      <Flex justify="space-between" align="flex-start">
        <div>
          <Text
            style={{
              color: "#888",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            {title}
          </Text>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              color,
              lineHeight: 1.2,
              margin: "6px 0 4px",
            }}
          >
            {value}
          </div>
          {sub && (
            <Flex align="center" gap={4}>
              {subUp !== undefined &&
                (subUp ? (
                  <ArrowUpOutlined style={{ color: "#27ae60", fontSize: 11 }} />
                ) : null)}
              <Text style={{ fontSize: 12, color: "#999" }}>{sub}</Text>
            </Flex>
          )}
        </div>
        <Flex
          align="center"
          justify="center"
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `${color}15`,
            fontSize: 20,
            color,
          }}
        >
          {icon}
        </Flex>
      </Flex>
    </Card>
  );
}

/* ── Main ────────────────────────────────────────────────────────────────── */
export default function TechReports() {
  const cp = useCompanyPath();
  const [dateRange, setDateRange] = useState(null);

  const totalCalls = 52;
  const doneCalls = 48;
  const doneRate = Math.round((doneCalls / totalCalls) * 100);

  const MONTHLY_COLS = [
    {
      title: "Month",
      dataIndex: "month",
      key: "month",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Done",
      dataIndex: "done",
      key: "done",
      render: (v, r) => (
        <Flex align="center" gap={8}>
          <Tag color="green" style={{ minWidth: 28, textAlign: "center" }}>
            {v}
          </Tag>
          <Progress
            percent={Math.round((v / r.total) * 100)}
            size="small"
            showInfo={false}
            strokeColor="#27ae60"
            style={{ width: 60, margin: 0 }}
          />
        </Flex>
      ),
    },
    {
      title: "Partial",
      dataIndex: "partial",
      key: "partial",
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
    {
      title: "Pending",
      dataIndex: "pending",
      key: "pending",
      render: (v) => <Tag color="orange">{v}</Tag>,
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="My Reports"
        subtitle="Your performance overview"
        backPath={cp("/technician/home")}
        accentColor="#4fc3f7"
      >
        {/* ── KPI Row ─────────────────────────────────────────────────── */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={12} md={6}>
            <KpiCard
              title="Total Calls"
              value={52}
              sub="This quarter"
              color={BLUE}
              icon={<PhoneOutlined />}
            />
          </Col>
          <Col xs={12} md={6}>
            <KpiCard
              title="Done"
              value={48}
              sub={`${doneRate}% rate`}
              subUp={true}
              color="#27ae60"
              icon={<CheckCircleOutlined />}
            />
          </Col>
          <Col xs={12} md={6}>
            <KpiCard
              title="Partially Done"
              value={3}
              sub="In progress"
              color="#2980b9"
              icon={<ClockCircleOutlined />}
            />
          </Col>
          <Col xs={12} md={6}>
            <KpiCard
              title="Pending"
              value={4}
              sub="Awaiting action"
              color="#e67e22"
              icon={<ClockCircleOutlined />}
            />
          </Col>
        </Row>

        {/* ── Completion + Top Equipment ────────────────────────────────── */}
        <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
          {/* Completion breakdown */}
          <Col xs={24} md={10}>
            <Card
              bordered={false}
              style={{
                borderRadius: 14,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                height: "100%",
              }}
              title={<Text strong>Status Breakdown</Text>}
            >
              {[
                { label: "Done", value: 48, color: "#27ae60", pct: 92 },
                { label: "Partially Done", value: 3, color: "#2980b9", pct: 6 },
                { label: "Pending", value: 4, color: "#e67e22", pct: 8 },
              ].map((item) => (
                <div key={item.label} style={{ marginBottom: 16 }}>
                  <Flex justify="space-between" style={{ marginBottom: 6 }}>
                    <Flex align="center" gap={8}>
                      <div
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 2,
                          background: item.color,
                        }}
                      />
                      <Text style={{ fontSize: 13, color: "#555" }}>
                        {item.label}
                      </Text>
                    </Flex>
                    <Flex align="center" gap={8}>
                      <Text strong style={{ fontSize: 14 }}>
                        {item.value}
                      </Text>
                      <Text style={{ fontSize: 12, color: "#aaa" }}>
                        {item.pct}%
                      </Text>
                    </Flex>
                  </Flex>
                  <Progress
                    percent={item.pct}
                    showInfo={false}
                    strokeColor={item.color}
                    trailColor="#f0f0f0"
                    strokeWidth={8}
                    style={{ margin: 0 }}
                  />
                </div>
              ))}

              {/* Technician profile strip */}
              <div
                style={{
                  marginTop: 20,
                  padding: "12px 16px",
                  background: `${BRAND}08`,
                  borderRadius: 10,
                  border: `1px solid ${BRAND}20`,
                }}
              >
                <Flex align="center" gap={12}>
                  <Avatar
                    size={38}
                    style={{ background: BRAND, fontWeight: 700 }}
                  >
                    RS
                  </Avatar>
                  <div>
                    <Text strong style={{ fontSize: 13, color: "#222" }}>
                      Rajesh Singh
                    </Text>
                    <br />
                    <Text style={{ fontSize: 12, color: "#888" }}>
                      IT Infrastructure Support · All India
                    </Text>
                  </div>
                </Flex>
              </div>
            </Card>
          </Col>

          {/* Top equipment serviced */}
          <Col xs={24} md={14}>
            <Card
              bordered={false}
              style={{
                borderRadius: 14,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                height: "100%",
              }}
              title={<Text strong>Top Equipment Serviced</Text>}
            >
              {TOP_EQUIPMENT.map((item, i) => (
                <div
                  key={item.equipment}
                  style={{
                    marginBottom: i < TOP_EQUIPMENT.length - 1 ? 14 : 0,
                  }}
                >
                  <Flex justify="space-between" style={{ marginBottom: 5 }}>
                    <Flex align="center" gap={8}>
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: 6,
                          background: `${BLUE}15`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 11,
                          fontWeight: 700,
                          color: BLUE,
                        }}
                      >
                        {i + 1}
                      </div>
                      <Text style={{ fontSize: 13 }}>{item.equipment}</Text>
                    </Flex>
                    <Flex align="center" gap={8}>
                      <Text strong style={{ fontSize: 13 }}>
                        {item.count}
                      </Text>
                      <Text style={{ fontSize: 12, color: "#aaa" }}>
                        {item.pct}%
                      </Text>
                    </Flex>
                  </Flex>
                  <Progress
                    percent={item.pct}
                    showInfo={false}
                    strokeColor={i === 0 ? BLUE : `${BLUE}99`}
                    trailColor="#f5f5f5"
                    strokeWidth={6}
                    style={{ margin: 0 }}
                  />
                </div>
              ))}
            </Card>
          </Col>
        </Row>

        {/* ── Monthly Summary ──────────────────────────────────────────── */}
        <Card
          bordered={false}
          style={{ borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          title={
            <Flex justify="space-between" align="center" wrap="wrap" gap={12}>
              <Text strong>Monthly Summary</Text>
              <RangePicker
                format="DD-MM-YYYY"
                onChange={setDateRange}
                style={{ width: 280 }}
                placeholder={["Start Date", "End Date"]}
              />
            </Flex>
          }
        >
          <Table
            dataSource={MONTHLY}
            columns={MONTHLY_COLS}
            rowKey="key"
            pagination={false}
            scroll={{ x: 480 }}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
