import React, { useMemo, useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Table,
  Tag,
  Select,
  Input,
  Row,
  Col,
  Statistic,
  Space,
} from "antd";
import {
  SearchOutlined,
  FileSearchOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import { getAuditLogs } from "@utils/appState";

const { Option } = Select;

export default function AuditLogs({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const [statusFilter, setStatusFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const logs = getAuditLogs();

  const successCount = logs.filter((item) => item.status === "success").length;
  const failedCount = logs.filter((item) => item.status === "failed").length;
  const moduleCount = new Set(logs.map((item) => item.module).filter(Boolean))
    .size;

  const dataSource = useMemo(() => {
    return logs
      .filter((item) => {
        if (statusFilter === "all") return true;
        return (item.status || "").toLowerCase() === statusFilter;
      })
      .filter((item) => {
        const haystack =
          `${item.actor || ""} ${item.role || ""} ${item.module || ""} ${item.action || ""} ${item.target || ""} ${item.device || ""}`.toLowerCase();
        return haystack.includes(searchText.toLowerCase());
      })
      .map((item, index) => ({
        ...item,
        key: item.id || `${item.time}-${index}`,
        no: index + 1,
      }));
  }, [logs, searchText, statusFilter]);

  const columns = [
    { title: "No", dataIndex: "no", width: 70 },
    {
      title: "Event ID",
      dataIndex: "id",
      width: 150,
      render: (value) => <Tag>{value}</Tag>,
    },
    {
      title: "Timestamp",
      dataIndex: "time",
      width: 200,
      render: (value) => new Date(value).toLocaleString(),
    },
    { title: "Actor", dataIndex: "actor", width: 180 },
    {
      title: "Role",
      dataIndex: "role",
      width: 120,
      render: (value) => <Tag>{value || "user"}</Tag>,
    },
    { title: "Module", dataIndex: "module", width: 160 },
    { title: "Action", dataIndex: "action", width: 260 },
    {
      title: "Target",
      dataIndex: "target",
      width: 150,
      render: (value) => value || "-",
    },
    {
      title: "Device",
      dataIndex: "device",
      width: 160,
      render: (value) => value || "-",
    },
    {
      title: "IP Address",
      dataIndex: "ip",
      width: 130,
      render: (value) => value || "-",
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 120,
      render: (value) => (
        <Tag color={value === "success" ? "green" : "red"}>
          {value || "info"}
        </Tag>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Audit Logs"
        subtitle="Track activity, security updates, and business events"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#1f618d"
      >
        <Card
          bordered={false}
          style={{
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          <Row gutter={12} style={{ marginBottom: 16 }}>
            <Col xs={24} md={8}>
              <Card size="small" style={{ borderRadius: 14 }}>
                <Statistic
                  title="Total Events"
                  value={logs.length}
                  prefix={<FileSearchOutlined />}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card size="small" style={{ borderRadius: 14 }}>
                <Statistic
                  title="Successful"
                  value={successCount}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: "#27ae60" }}
                />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card size="small" style={{ borderRadius: 14 }}>
                <Statistic
                  title="Failed"
                  value={failedCount}
                  prefix={<ExclamationCircleOutlined />}
                  valueStyle={{ color: "#c0392b" }}
                />
              </Card>
            </Col>
          </Row>

          <Row gutter={[12, 12]} style={{ marginBottom: 14 }}>
            <Col xs={24} md={14}>
              <Input
                size="large"
                allowClear
                prefix={<SearchOutlined />}
                placeholder="Search actor, action, role, module, target or device"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </Col>
            <Col xs={24} md={10}>
              <Select
                size="large"
                style={{ width: "100%" }}
                value={statusFilter}
                onChange={setStatusFilter}
              >
                <Option value="all">All Status</Option>
                <Option value="success">Success</Option>
                <Option value="failed">Failed</Option>
              </Select>
            </Col>
          </Row>

          <Space style={{ marginBottom: 12 }} wrap>
            <Tag color="blue">Modules: {moduleCount}</Tag>
            <Tag color="green">Demo rows included</Tag>
            <Tag color="purple">
              Profile, security, categories and sales events
            </Tag>
          </Space>

          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={{ pageSize: 10 }}
            scroll={{ x: 1480 }}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
