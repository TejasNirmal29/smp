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
const ACCENT = "#8e44ad";

const INITIAL_CUSTOMERS = [
  {
    id: 1,
    companyName: "Tata Consultancy Services (TCS)",
    pocName: "Rajesh Singh",
    contact: "9876543210",
    pocEmail: "rajesh@tcs.com",
    city: "Mumbai",
    category: "IT Services",
    calls: 5,
  },
  {
    id: 2,
    companyName: "Infosys Limited",
    pocName: "Priya Mehta",
    contact: "9123456789",
    pocEmail: "priya@infosys.com",
    city: "Pune",
    category: "IT Services",
    calls: 8,
  },
  {
    id: 3,
    companyName: "Wipro Technologies",
    pocName: "Amit Verma",
    contact: "9988776655",
    pocEmail: "amit@wipro.com",
    city: "Nashik",
    category: "IT Infrastructure",
    calls: 3,
  },
  {
    id: 4,
    companyName: "HCL Technologies",
    pocName: "Vikram Kumar",
    contact: "9765432109",
    pocEmail: "vikram@hcl.com",
    city: "Mumbai",
    category: "IT Services",
    calls: 12,
  },
  {
    id: 5,
    companyName: "Tech Mahindra Limited",
    pocName: "Neha Desai",
    contact: "9112345678",
    pocEmail: "neha@techmahindra.com",
    city: "Bangalore",
    category: "Software Development",
    calls: 6,
  },
];

const CATEGORY_COLOR = {
  "IT Services": "blue",
  "IT Infrastructure": "cyan",
  "Software Development": "purple",
  Consulting: "orange",
  Other: "default",
};

export default function CustomerList() {
  const navigate = useNavigate();
  const cp = useCompanyPath();
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");

  const handleDelete = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    message.success("Company removed.");
  };

  const filtered = customers.filter(
    (c) =>
      !search ||
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.pocName.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase()) ||
      c.pocEmail.toLowerCase().includes(search.toLowerCase()) ||
      c.contact.includes(search),
  );

  const COLUMNS = [
    { title: "#", dataIndex: "id", key: "id", width: 50 },
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
      render: (v) => <strong>{v}</strong>,
    },
    { title: "POC Name", dataIndex: "pocName", key: "pocName" },
    { title: "Contact", dataIndex: "contact", key: "contact" },
    {
      title: "POC Email",
      dataIndex: "pocEmail",
      key: "pocEmail",
      ellipsis: true,
      width: 180,
    },
    { title: "City", dataIndex: "city", key: "city" },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (v) => <Tag color={CATEGORY_COLOR[v] || "default"}>{v}</Tag>,
    },
    {
      title: "Calls",
      dataIndex: "calls",
      key: "calls",
      render: (v) => <Tag color={v > 5 ? "green" : "blue"}>{v}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      render: (_, row) => (
        <Popconfirm
          title="Remove this company?"
          okText="Yes, Remove"
          cancelText="Cancel"
          onConfirm={() => handleDelete(row.id)}
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
        >
          <Button size="small" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Customers"
        subtitle="All registered customers"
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
              {filtered.length} Customer{filtered.length !== 1 ? "s" : ""}
            </Title>
            <Input
              prefix={<SearchOutlined style={{ color: "#aaa" }} />}
              placeholder="Search by customer, POC, city, email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 300 }}
              allowClear
            />
          </Space>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate(cp("/manager/add-customer"))}
            style={{
              background: BRAND,
              borderColor: BRAND,
              borderRadius: 8,
              fontWeight: 600,
              height: 38,
            }}
          >
            Add Customer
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
            scroll={{ x: 1000 }}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
