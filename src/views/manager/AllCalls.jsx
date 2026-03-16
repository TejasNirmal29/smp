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
  Avatar,
  Typography,
  Flex,
  message,
  Badge,
  DatePicker,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  UserAddOutlined,
  UserOutlined,
  FireOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { Option } = Select;
const { Text } = Typography;
const { RangePicker } = DatePicker;
const BRAND = "#701a40";

/* ── Technician pool — with active call counts ───────────────────────────── */
const TECHNICIANS = [
  { id: 1, name: "Arjun Sharma", city: "Mumbai", activeCalls: 3 },
  { id: 2, name: "Vijay Patil", city: "Pune", activeCalls: 1 },
  { id: 3, name: "Ravi Mehta", city: "Nashik", activeCalls: 0 },
  { id: 4, name: "Suresh Kumar", city: "Mumbai", activeCalls: 2 },
];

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
    issueBrief: "Laptop screen flickering - Multiple units",
    product: "Laptop",
    status: "Pending",
    date: "2026-03-10",
    tech: "Arjun",
    priority: "High",
  },
  {
    id: 2,
    customer: "Infosys Limited",
    phone: "9123456789",
    issueBrief: "Desktop won't boot - Critical workstation",
    product: "Desktop",
    status: "Partially Done",
    date: "2026-03-11",
    tech: "Vijay",
    priority: "Normal",
  },
  {
    id: 3,
    customer: "Wipro Technologies",
    phone: "9988776655",
    issueBrief: "Network switch malfunction - Data center",
    product: "Switches",
    status: "Done",
    date: "2026-03-09",
    tech: "Ravi",
    priority: "Normal",
  },
  {
    id: 4,
    customer: "HCL Technologies",
    phone: "9765432109",
    issueBrief: "Server overheating",
    product: "Server",
    status: "Pending",
    date: "2026-03-12",
    tech: "Unassigned",
    priority: "Urgent",
  },
  {
    id: 5,
    customer: "Tech Mahindra Limited",
    phone: "9112345678",
    issueBrief: "Firewall configuration - Security update",
    product: "Firewall",
    status: "Pending",
    date: "2026-03-08",
    tech: "Unassigned",
    priority: "Low",
  },
];

/* ── Active call load colour ─────────────────────────────────────────────── */
function loadColor(n) {
  if (n === 0) return "#27ae60";
  if (n <= 2) return "#e67e22";
  return "#e74c3c";
}
function loadLabel(n) {
  if (n === 0) return "Free";
  if (n <= 2) return "Moderate";
  return "Busy";
}

export default function AllCalls() {
  const navigate = useNavigate();
  const cp = useCompanyPath();

  const [data, setData] = useState(INITIAL_DATA);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const [dateRange, setDateRange] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCall, setSelectedCall] = useState(null);
  const [selectedTech, setSelectedTech] = useState(null);
  const [saving, setSaving] = useState(false);

  /* ── Live active call count per tech (derived from data state) ──────────── */
  const activeCounts = (techName) =>
    data.filter((r) => r.tech === techName && r.status !== "Done").length;

  /* ── Filter by search, status, and date range ─────────────────────────── */
  const filtered = data.filter((r) => {
    const matchSearch =
      !search ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.issueBrief.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || r.status === statusFilter;

    let matchDate = true;
    if (dateRange && dateRange[0] && dateRange[1]) {
      const callDate = new Date(r.date);
      const startDate = dateRange[0].toDate();
      const endDate = dateRange[1].toDate();
      matchDate = callDate >= startDate && callDate <= endDate;
    }

    return matchSearch && matchStatus && matchDate;
  });

  const openAssign = (record) => {
    setSelectedCall(record);
    setSelectedTech(null);
    setModalOpen(true);
  };

  const handleAssign = () => {
    if (!selectedTech) {
      message.error("Please select a technician.");
      return;
    }
    setSaving(true);
    const techName = TECHNICIANS.find((t) => t.id === selectedTech)?.name;
    setTimeout(() => {
      setData((prev) =>
        prev.map((r) =>
          r.id === selectedCall.id ? { ...r, tech: techName } : r,
        ),
      );
      message.success(`${techName} assigned to call #${selectedCall.id}.`);
      setSaving(false);
      setModalOpen(false);
      setSelectedCall(null);
      setSelectedTech(null);
    }, 400);
  };

  const COLUMNS = [
    { title: "#", dataIndex: "id", key: "id", width: 50 },
    {
      title: "Company",
      dataIndex: "customer",
      key: "customer",
      render: (v) => <strong>{v}</strong>,
    },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Issue", dataIndex: "issueBrief", key: "issueBrief" },
    { title: "Category", dataIndex: "product", key: "product" },
    { title: "Date", dataIndex: "date", key: "date" },
    {
      title: "Technician",
      dataIndex: "tech",
      key: "tech",
      render: (tech) =>
        tech === "Unassigned" ? (
          <Tag color="red" style={{ fontWeight: 600 }}>
            Unassigned
          </Tag>
        ) : (
          <Flex align="center" gap={6}>
            <Avatar
              size={22}
              style={{ background: BRAND, fontSize: 11, flexShrink: 0 }}
            >
              {tech.charAt(0)}
            </Avatar>
            <Text style={{ fontSize: 13 }}>{tech}</Text>
          </Flex>
        ),
    },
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
      render: (s) => <Tag color={STATUS_COLOR[s] || "default"}>{s}</Tag>,
    },
    {
      title: "Action",
      key: "action",
      fixed: "right",
      width: 150,
      render: (_, row) =>
        row.tech === "Unassigned" ? (
          <Button
            size="small"
            icon={<UserAddOutlined />}
            onClick={() => openAssign(row)}
            style={{
              background: BRAND,
              borderColor: BRAND,
              color: "#fff",
              borderRadius: 6,
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            Assign Tech
          </Button>
        ) : (
          <Button
            size="small"
            icon={<UserOutlined />}
            onClick={() => openAssign(row)}
            style={{ borderRadius: 6, fontSize: 12 }}
          >
            Reassign
          </Button>
        ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="All Calls"
        subtitle="View and manage all service calls"
        backPath={cp("/manager/home")}
        accentColor="#f5b041"
      >
        {/* Toolbar */}
        <Space
          wrap
          style={{
            marginBottom: 16,
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Space wrap>
            <Input
              prefix={<SearchOutlined />}
              placeholder="Search by company or issue…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 240 }}
              allowClear
            />
            <Select
              placeholder="Filter by status"
              allowClear
              style={{ width: 180 }}
              onChange={setStatusFilter}
            >
              <Option value="Pending">
                <Tag color="orange" style={{ margin: 0 }}>
                  Pending
                </Tag>
              </Option>
              <Option value="Partially Done">
                <Tag color="blue" style={{ margin: 0 }}>
                  Partially Done
                </Tag>
              </Option>
              <Option value="Done">
                <Tag color="green" style={{ margin: 0 }}>
                  Done
                </Tag>
              </Option>
            </Select>
            <RangePicker
              format="DD-MM-YYYY"
              onChange={setDateRange}
              style={{ width: 240 }}
              placeholder={["Start Date", "End Date"]}
            />
          </Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate(cp("/manager/add-call"))}
            style={{ background: BRAND, borderColor: BRAND }}
          >
            New Call
          </Button>
        </Space>

        {/* Table */}
        <Table
          dataSource={filtered}
          columns={COLUMNS}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          style={{ borderRadius: 12 }}
        />

        {/* ── Assign Technician Modal ─────────────────────────────────────── */}
        <Modal
          title={
            <Flex align="center" gap={8}>
              <UserAddOutlined style={{ color: BRAND, fontSize: 16 }} />
              <span style={{ fontWeight: 700, fontSize: 15 }}>
                Assign Technician — Call #{selectedCall?.id}
              </span>
            </Flex>
          }
          open={modalOpen}
          onOk={handleAssign}
          onCancel={() => {
            setModalOpen(false);
            setSelectedCall(null);
            setSelectedTech(null);
          }}
          okText="Save Assignment"
          cancelText="Cancel"
          confirmLoading={saving}
          destroyOnClose
          width={520}
        >
          {/* Call summary banner */}
          {selectedCall && (
            <Flex
              gap={12}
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
                <b>Company:</b> {selectedCall.customer}
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Issue:</b> {selectedCall.issueBrief}
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Category:</b> {selectedCall.product}
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Priority:</b>{" "}
                <Tag
                  color={PRIORITY_COLOR[selectedCall.priority]}
                  style={{ margin: 0 }}
                >
                  {selectedCall.priority}
                </Tag>
              </Text>
              <Text style={{ fontSize: 13 }}>
                <b>Current Tech:</b>{" "}
                <Tag
                  color={selectedCall.tech === "Unassigned" ? "red" : "blue"}
                  style={{ margin: 0 }}
                >
                  {selectedCall.tech}
                </Tag>
              </Text>
            </Flex>
          )}

          {/* Technician selectable cards */}
          <Text
            style={{
              fontWeight: 600,
              fontSize: 13,
              display: "block",
              marginBottom: 12,
            }}
          >
            Select a Technician
          </Text>

          <Flex vertical gap={10}>
            {TECHNICIANS.map((tech) => {
              const liveActive = activeCounts(tech.name.split(" ")[0]);
              const totalActive = tech.activeCalls + liveActive;
              const color = loadColor(totalActive);
              const label = loadLabel(totalActive);
              const isSel = selectedTech === tech.id;

              return (
                <Flex
                  key={tech.id}
                  align="center"
                  gap={14}
                  onClick={() => setSelectedTech(tech.id)}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    border: isSel
                      ? `2px solid ${BRAND}`
                      : "1.5px solid #e8e8e8",
                    background: isSel ? `${BRAND}08` : "#fff",
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}
                >
                  {/* Avatar */}
                  <Avatar
                    size={40}
                    style={{
                      background: isSel ? BRAND : "#bbb",
                      fontWeight: 700,
                      fontSize: 15,
                      flexShrink: 0,
                    }}
                  >
                    {tech.name.charAt(0)}
                  </Avatar>

                  {/* Info */}
                  <Flex vertical gap={2} style={{ flex: 1, minWidth: 0 }}>
                    <Text
                      style={{ fontWeight: 600, fontSize: 14, color: "#222" }}
                    >
                      {tech.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: "#888" }}>
                      {tech.city}
                    </Text>
                  </Flex>

                  {/* Active call load badge */}
                  <Flex
                    vertical
                    align="center"
                    gap={3}
                    style={{ flexShrink: 0 }}
                  >
                    <Flex
                      align="center"
                      gap={5}
                      style={{
                        background: `${color}18`,
                        border: `1px solid ${color}44`,
                        borderRadius: 8,
                        padding: "3px 10px",
                      }}
                    >
                      <FireOutlined style={{ color, fontSize: 12 }} />
                      <Text style={{ fontSize: 13, fontWeight: 700, color }}>
                        {totalActive}
                      </Text>
                      <Text style={{ fontSize: 11, color: "#999" }}>
                        active
                      </Text>
                    </Flex>
                    <Text
                      style={{
                        fontSize: 10,
                        color,
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: 0.5,
                      }}
                    >
                      {label}
                    </Text>
                  </Flex>

                  {/* Selected tick */}
                  {isSel && (
                    <Tag
                      color="green"
                      style={{ fontWeight: 600, fontSize: 12, flexShrink: 0 }}
                    >
                      Selected ✓
                    </Tag>
                  )}
                </Flex>
              );
            })}
          </Flex>

          {/* Workload legend */}
          <Flex
            gap={16}
            style={{
              marginTop: 16,
              padding: "10px 14px",
              background: "#fafafa",
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 11, color: "#aaa" }}>Workload:</Text>
            {[
              { label: "Free", color: "#27ae60", range: "0" },
              { label: "Moderate", color: "#e67e22", range: "1-2" },
              { label: "Busy", color: "#e74c3c", range: "3+" },
            ].map((item) => (
              <Flex key={item.label} align="center" gap={5}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 2,
                    background: item.color,
                  }}
                />
                <Text style={{ fontSize: 11, color: "#666" }}>
                  {item.label} ({item.range})
                </Text>
              </Flex>
            ))}
          </Flex>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
