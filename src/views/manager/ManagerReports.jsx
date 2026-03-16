import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Select,
  DatePicker,
  Progress,
  Flex,
  Typography,
  Avatar,
} from "antd";
import {
  PhoneOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;
const { RangePicker } = DatePicker;
const { Text, Title } = Typography;

const BRAND = "#701a40";
const DARK = "#5a1430";
const GOLD = "#f5b041";

/* ── Data ───────────────────────────────────────────────────────────────── */
const MONTHLY = [
  { key: 1, month: "Jan 2026", total: 42, done: 38, partial: 2, pending: 2 },
  { key: 2, month: "Feb 2026", total: 51, done: 46, partial: 3, pending: 2 },
  { key: 3, month: "Mar 2026", total: 28, done: 22, partial: 2, pending: 4 },
];

const TECHNICIANS = [
  {
    key: 1,
    name: "Arjun Sharma",
    assigned: 40,
    done: 37,
    partial: 2,
    city: "Mumbai",
  },
  {
    key: 2,
    name: "Vijay Patil",
    assigned: 35,
    done: 30,
    partial: 3,
    city: "Pune",
  },
  {
    key: 3,
    name: "Ravi Mehta",
    assigned: 28,
    done: 27,
    partial: 1,
    city: "Nashik",
  },
  {
    key: 4,
    name: "Suresh Kumar",
    assigned: 18,
    done: 14,
    partial: 2,
    city: "Mumbai",
  },
];

const TOP_EQUIPMENT = [
  { equipment: "Laptop", count: 32, pct: 26 },
  { equipment: "Server", count: 24, pct: 20 },
  { equipment: "Network Switches", count: 19, pct: 16 },
  { equipment: "Desktop Workstation", count: 15, pct: 12 },
  { equipment: "Storage", count: 12, pct: 10 },
];

const STATUS_COLORS = {
  done: "#27ae60",
  partial: "#2980b9",
  pending: "#e67e22",
};

/* ── KPI card ────────────────────────────────────────────────────────────── */
function KpiCard({ title, value, sub, subUp, color, icon, suffix }) {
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
              fontSize: 32,
              fontWeight: 700,
              color,
              lineHeight: 1.2,
              margin: "6px 0 4px",
            }}
          >
            {value}
            {suffix && (
              <span style={{ fontSize: 16, fontWeight: 400, color: "#aaa" }}>
                {suffix}
              </span>
            )}
          </div>
          {sub && (
            <Flex align="center" gap={4}>
              {subUp !== undefined &&
                (subUp ? (
                  <ArrowUpOutlined style={{ color: "#27ae60", fontSize: 11 }} />
                ) : (
                  <ArrowDownOutlined
                    style={{ color: "#e74c3c", fontSize: 11 }}
                  />
                ))}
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
export default function ManagerReports() {
  const cp = useCompanyPath();
  const [techFilter, setTechFilter] = useState("all");

  const totalCalls = 121;
  const doneCalls = 95;
  const partialCalls = 17;
  const pendingCalls = 9;
  const doneRate = Math.round((doneCalls / totalCalls) * 100);

  const filteredTechs =
    techFilter === "all"
      ? TECHNICIANS
      : TECHNICIANS.filter((t) => t.name.toLowerCase().startsWith(techFilter));

  /* ── Monthly table columns ───────────────────────────────────────────── */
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
          <Tag color="green" style={{ minWidth: 32, textAlign: "center" }}>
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

  /* ── Technician table columns ────────────────────────────────────────── */
  const TECH_COLS = [
    {
      title: "Technician",
      dataIndex: "name",
      key: "name",
      render: (name, r) => (
        <Flex align="center" gap={10}>
          <Avatar
            size={32}
            style={{ background: BRAND, fontSize: 13, fontWeight: 700 }}
          >
            {name.charAt(0)}
          </Avatar>
          <div>
            <Text strong style={{ fontSize: 13 }}>
              {name}
            </Text>
            <br />
            <Text style={{ fontSize: 11, color: "#aaa" }}>{r.city}</Text>
          </div>
        </Flex>
      ),
    },
    {
      title: "Assigned",
      dataIndex: "assigned",
      key: "assigned",
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: "Completion",
      key: "completion",
      render: (_, r) => {
        const pct = Math.round((r.done / r.assigned) * 100);
        return (
          <Flex align="center" gap={8}>
            <Progress
              percent={pct}
              size="small"
              showInfo={false}
              strokeColor="#27ae60"
              style={{ width: 80, margin: 0 }}
            />
            <Text style={{ fontSize: 12, color: "#27ae60", fontWeight: 600 }}>
              {pct}%
            </Text>
          </Flex>
        );
      },
    },
    {
      title: "Done",
      dataIndex: "done",
      key: "done",
      render: (v) => <Tag color="green">{v}</Tag>,
    },
    {
      title: "Partial",
      dataIndex: "partial",
      key: "partial",
      render: (v) => <Tag color="blue">{v}</Tag>,
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Reports"
        subtitle="Performance overview and analytics"
        backPath={cp("/manager/home")}
        accentColor={GOLD}
      >
        {/* ── KPI Row ─────────────────────────────────────────────────── */}
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={12} sm={12} md={6}>
            <KpiCard
              title="Total Calls"
              value={121}
              sub="This quarter"
              color={BRAND}
              icon={<PhoneOutlined />}
            />
          </Col>
          <Col xs={12} sm={12} md={6}>
            <KpiCard
              title="Done"
              value={95}
              sub={`${doneRate}% completion rate`}
              subUp={true}
              color="#27ae60"
              icon={<CheckCircleOutlined />}
            />
          </Col>
          <Col xs={12} sm={12} md={6}>
            <KpiCard
              title="Partially Done"
              value={17}
              sub="In progress"
              color="#2980b9"
              icon={<ClockCircleOutlined />}
            />
          </Col>
          <Col xs={12} sm={12} md={6}>
            <KpiCard
              title="Pending"
              value={9}
              sub="Awaiting action"
              color="#e67e22"
              icon={<ClockCircleOutlined />}
            />
          </Col>
        </Row>

        {/* ── Status overview + Top Equipment ────────────────────────────── */}
        <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
          {/* Status donut summary */}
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
                {
                  label: "Done",
                  value: doneCalls,
                  color: STATUS_COLORS.done,
                  pct: doneRate,
                },
                {
                  label: "Partially Done",
                  value: partialCalls,
                  color: STATUS_COLORS.partial,
                  pct: Math.round((partialCalls / totalCalls) * 100),
                },
                {
                  label: "Pending",
                  value: pendingCalls,
                  color: STATUS_COLORS.pending,
                  pct: Math.round((pendingCalls / totalCalls) * 100),
                },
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
                      <Text strong style={{ fontSize: 14, color: "#222" }}>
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
            </Card>
          </Col>

          {/* Top Equipment */}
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
                          background: `${BRAND}15`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 11,
                          fontWeight: 700,
                          color: BRAND,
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
                    strokeColor={i === 0 ? BRAND : `${BRAND}${70 - i * 10}`}
                    trailColor="#f5f5f5"
                    strokeWidth={6}
                    style={{ margin: 0 }}
                  />
                </div>
              ))}
            </Card>
          </Col>
        </Row>

        {/* ── Monthly summary table ────────────────────────────────────── */}
        <Card
          bordered={false}
          style={{
            borderRadius: 14,
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            marginBottom: 20,
          }}
          title={
            <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
              <Text strong>Monthly Summary</Text>
              <RangePicker picker="month" size="small" />
            </Flex>
          }
        >
          <Table
            dataSource={MONTHLY}
            columns={MONTHLY_COLS}
            rowKey="key"
            pagination={false}
            scroll={{ x: 520 }}
            style={{ marginTop: 4 }}
          />
        </Card>

        {/* ── Technician performance table ─────────────────────────────── */}
        <Card
          bordered={false}
          style={{ borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          title={
            <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
              <Text strong>Technician Performance</Text>
              <Select
                value={techFilter}
                onChange={setTechFilter}
                size="small"
                style={{ width: 160 }}
              >
                <Option value="all">All Technicians</Option>
                <Option value="arjun">Arjun Sharma</Option>
                <Option value="vijay">Vijay Patil</Option>
                <Option value="ravi">Ravi Mehta</Option>
                <Option value="suresh">Suresh Kumar</Option>
              </Select>
            </Flex>
          }
        >
          <Table
            dataSource={filteredTechs}
            columns={TECH_COLS}
            rowKey="key"
            pagination={false}
            scroll={{ x: 600 }}
            style={{ marginTop: 4 }}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
