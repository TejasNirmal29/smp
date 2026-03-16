import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Tag,
  Button,
  Card,
  Space,
  Typography,
  Popconfirm,
  message,
  Input,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Title } = Typography;
const BRAND = "#701a40";
const ACCENT = "#16a085";

const INITIAL_TECHNICIANS = [
  {
    id: 1,
    name: "Arjun Sharma",
    phone: "9876541230",
    email: "arjun@iravya.com",
    city: "Mumbai",
    status: "Active",
    documentType: "Pan",
    documentNumber: "ABCD1234E",
    joinDate: "2023-05-15",
  },
  {
    id: 2,
    name: "Vijay Patil",
    phone: "9123456780",
    email: "vijay@iravya.com",
    city: "Pune",
    status: "Active",
    documentType: "Aadhaar",
    documentNumber: "123456789012",
    joinDate: "2022-03-20",
  },
  {
    id: 3,
    name: "Ravi Mehta",
    phone: "9988001122",
    email: "ravi@iravya.com",
    city: "Nashik",
    status: "Active",
    documentType: "Pan",
    documentNumber: "EFGH5678I",
    joinDate: "2020-01-10",
  },
  {
    id: 4,
    name: "Suresh Kumar",
    phone: "9765001234",
    email: "suresh@iravya.com",
    city: "Mumbai",
    status: "Inactive",
    documentType: "Aadhaar",
    documentNumber: "987654321098",
    joinDate: "2021-11-05",
  },
];

export default function TechnicianList() {
  const navigate = useNavigate();
  const cp = useCompanyPath();
  const [technicians, setTechnicians] = useState(INITIAL_TECHNICIANS);
  const [search, setSearch] = useState("");

  const filtered = technicians.filter(
    (t) =>
      !search ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.city.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase()) ||
      t.phone.includes(search),
  );

  const COLUMNS = [
    { title: "#", dataIndex: "id", key: "id", width: 50 },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      render: (v) => <strong>{v}</strong>,
    },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "City", dataIndex: "city", key: "city" },
    {
      title: "Document Type",
      dataIndex: "documentType",
      key: "documentType",
      render: (v) => <Tag color={v === "Pan" ? "blue" : "cyan"}>{v}</Tag>,
    },
    {
      title: "Document Number",
      dataIndex: "documentNumber",
      key: "documentNumber",
      ellipsis: true,
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (v) => <Tag color={v === "Active" ? "green" : "red"}>{v}</Tag>,
    },
  ];
  const url = cp("/manager/add-technical");

  return (
    <AppLayout>
      <PageShell
        title="Technicians"
        subtitle="All registered technicians"
        backPath={cp("/manager/home")}
        accentColor={ACCENT}
      >
        {/* ── Toolbar ───────────────────────────────────────────────────── */}
        <Space
          style={{
            marginBottom: 20,
            justifyContent: "space-between",
            width: "100%",
            flexWrap: "wrap",
          }}
        >
          <Space wrap>
            <Title level={5} style={{ margin: 0, color: "#555" }}>
              {filtered.length} Technician{filtered.length !== 1 ? "s" : ""}
            </Title>
            <Input
              prefix={<SearchOutlined style={{ color: "#aaa" }} />}
              placeholder="Search by name, city, email, phone…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 300 }}
              allowClear
            />
          </Space>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate(url)}
            style={{
              background: BRAND,
              borderColor: BRAND,
              borderRadius: 8,
              fontWeight: 600,
              height: 38,
            }}
          >
            Add Technician
          </Button>
        </Space>

        {/* ── Table ─────────────────────────────────────────────────────── */}
        <Card
          bordered={false}
          style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <Table
            dataSource={filtered}
            columns={COLUMNS}
            rowKey="id"
            pagination={{ pageSize: 8, showSizeChanger: false }}
            scroll={{ x: 900 }}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
