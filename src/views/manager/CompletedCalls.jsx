import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Table, Tag, Input, Space, Statistic, Card, Row, Col } from "antd";
import { SearchOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

const DATA = [
  {
    id: 3,
    customer: "Sunil Patil",
    phone: "9988776655",
    issue: "Refrigerator leak",
    date: "2026-03-09",
    tech: "Ravi",
    charge: 850,
  },
  {
    id: 5,
    customer: "Deepak Verma",
    phone: "9765432109",
    issue: "Microwave spark",
    date: "2026-03-08",
    tech: "Arjun",
    charge: 650,
  },
];

const COLUMNS = [
  { title: "#", dataIndex: "id", key: "id", width: 50 },
  { title: "Customer", dataIndex: "customer", key: "customer" },
  { title: "Phone", dataIndex: "phone", key: "phone" },
  { title: "Issue", dataIndex: "issue", key: "issue" },
  { title: "Technician", dataIndex: "tech", key: "tech" },
  { title: "Date", dataIndex: "date", key: "date" },
  {
    title: "Charge (₹)",
    dataIndex: "charge",
    key: "charge",
    render: (v) => `₹${v}`,
  },
  {
    title: "Status",
    key: "status",
    render: () => <Tag color="green">Completed</Tag>,
  },
];

export default function CompletedCalls() {
  const cp = useCompanyPath();
  return (
    <AppLayout>
      <PageShell
        title="Completed Calls"
        subtitle="All resolved service calls"
        backPath={cp("/manager/home")}
        accentColor="#27ae60"
      >
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={12} md={6}>
            <Card>
              <Statistic
                title="Total Completed"
                value={2}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: "#27ae60" }}
              />
            </Card>
          </Col>
          <Col xs={12} md={6}>
            <Card>
              <Statistic
                title="Total Revenue"
                value={1500}
                prefix="₹"
                valueStyle={{ color: "#701a40" }}
              />
            </Card>
          </Col>
        </Row>
        <Input
          prefix={<SearchOutlined />}
          placeholder="Search completed calls..."
          style={{ width: 240, marginBottom: 16 }}
        />
        <Table
          dataSource={DATA}
          columns={COLUMNS}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 600 }}
        />
      </PageShell>
    </AppLayout>
  );
}
