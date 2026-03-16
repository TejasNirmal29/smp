import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Table, Tag, Input, DatePicker, Space, Flex } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";

const { RangePicker } = DatePicker;

const DATA = [
  {
    id: 3,
    customer: "Wipro Technologies",
    category: "IT Infrastructure",
    issue: "Network switch malfunction - Data center",
    equipment: "Switches",
    date: "2026-03-09",
  },
  {
    id: 4,
    customer: "Tech Mahindra Limited",
    category: "IT Services",
    issue: "Firewall configuration - Security update",
    equipment: "Firewall",
    date: "2026-03-08",
  },
  {
    id: 7,
    customer: "Infosys Limited",
    category: "IT Services",
    issue: "Workstation performance - Memory upgrade",
    equipment: "Workstation",
    date: "2026-03-07",
  },
  {
    id: 4,
    customer: "HCL Technologies",
    category: "IT Services",
    issue: "Server overheating - Need cooling check",
    equipment: "Server",
    date: "2026-03-06",
  },
  {
    id: 6,
    customer: "Tata Consultancy Services (TCS)",
    category: "IT Services",
    issue: "Storage array issue - Raid rebuild needed",
    equipment: "Storage",
    date: "2026-03-05",
  },
];

const CATEGORY_COLOR = {
  "IT Services": "blue",
  "IT Infrastructure": "cyan",
  "Software Development": "purple",
  Consulting: "orange",
  Other: "default",
};

const COLS = [
  { title: "#", dataIndex: "id", key: "id", width: 50 },
  { title: "Customer", dataIndex: "customer", key: "customer" },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    render: (v) => <Tag color={CATEGORY_COLOR[v] || "default"}>{v}</Tag>,
  },
  { title: "Issue", dataIndex: "issue", key: "issue" },
  { title: "Equipment", dataIndex: "equipment", key: "equipment" },
  { title: "Date", dataIndex: "date", key: "date" },
  {
    title: "Status",
    key: "status",
    render: () => <Tag color="green">Closed</Tag>,
  },
];

export default function TechClosedCalls() {
  const cp = useCompanyPath();
  const [search, setSearch] = useState("");
  const [dateRange, setDateRange] = useState(null);

  const filtered = DATA.filter((r) => {
    const matchSearch =
      !search ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.issue.toLowerCase().includes(search.toLowerCase()) ||
      r.equipment.toLowerCase().includes(search.toLowerCase()) ||
      r.category.toLowerCase().includes(search.toLowerCase());

    let matchDate = true;
    if (dateRange && dateRange[0] && dateRange[1]) {
      const callDate = new Date(r.date);
      const startDate = dateRange[0].toDate();
      const endDate = dateRange[1].toDate();
      matchDate = callDate >= startDate && callDate <= endDate;
    }

    return matchSearch && matchDate;
  });

  return (
    <AppLayout>
      <PageShell
        title="Closed Calls"
        subtitle="All resolved calls by you"
        backPath={cp("/technician/home")}
        accentColor="#c62828"
      >
        {/* Toolbar with Search and Date Filter */}
        <Flex gap={12} wrap="wrap" style={{ marginBottom: 16 }}>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search customer, issue, category, or equipment…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            allowClear
            style={{ width: 350 }}
          />
          <RangePicker
            format="DD-MM-YYYY"
            onChange={setDateRange}
            style={{ width: 280 }}
            placeholder={["Start Date", "End Date"]}
          />
        </Flex>

        <Table
          dataSource={filtered}
          columns={COLS}
          rowKey="id"
          scroll={{ x: 800 }}
          pagination={{ pageSize: 10, showSizeChanger: false }}
        />
      </PageShell>
    </AppLayout>
  );
}
