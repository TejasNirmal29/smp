import React, { useState, useMemo } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Card,
  Row,
  Col,
  Typography,
  Flex,
  Table,
  Drawer,
  Tag,
  Statistic,
  Button,
  Divider,
  Progress,
  Avatar,
  Tabs,
  Select,
  DatePicker,
  Badge,
  Empty,
} from "antd";
import {
  BarChartOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  GiftOutlined,
  PhoneOutlined,
  TeamOutlined,
  CarOutlined,
  GlobalOutlined,
  UserOutlined,
  CheckCircleOutlined,
  FilterOutlined,
  CalendarOutlined,
  DownOutlined,
  UpOutlined,
  ArrowRightOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
dayjs.extend(isBetween);

const { Text, Title } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

const BRAND = "#701a40";
const BRAND_LIGHT = "#faf0f4";

/* ─────────────────────────────────────────────────────────────
   LOCATIONS
───────────────────────────────────────────────────────────── */
const CITIES = ["Mumbai", "Pune", "Thane", "Nashik"];
const BRANCHES = {
  Mumbai: ["Andheri West", "BKC", "Lower Parel", "Dadar"],
  Pune: ["Viman Nagar", "Hinjewadi", "Kothrud", "Pimpri"],
  Thane: ["Thane West", "Ghodbunder", "Majiwada"],
  Nashik: ["Nashik Road", "Satpur", "Ambad"],
};
const ALL_BRANCHES = Object.values(BRANCHES).flat();

const TECH_CITY = {
  "Arjun Sharma": "Mumbai",
  "Vijay Patil": "Pune",
  "Ravi Mehta": "Mumbai",
  "Suresh Kumar": "Thane",
};
const TECH_BRANCH = {
  "Arjun Sharma": "Andheri West",
  "Vijay Patil": "Viman Nagar",
  "Ravi Mehta": "Lower Parel",
  "Suresh Kumar": "Thane West",
};

/* ─────────────────────────────────────────────────────────────
   RAW DATA
───────────────────────────────────────────────────────────── */
const RAW_CALLS = [
  {
    id: 1,
    tech: "Arjun Sharma",
    date: "2026-03-01",
    status: "done",
    city: "Mumbai",
    branch: "Andheri West",
  },
  {
    id: 2,
    tech: "Arjun Sharma",
    date: "2026-03-02",
    status: "done",
    city: "Mumbai",
    branch: "BKC",
  },
  {
    id: 3,
    tech: "Arjun Sharma",
    date: "2026-03-03",
    status: "partial",
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    id: 4,
    tech: "Arjun Sharma",
    date: "2026-03-05",
    status: "pending",
    city: "Mumbai",
    branch: "Dadar",
  },
  {
    id: 5,
    tech: "Arjun Sharma",
    date: "2026-03-06",
    status: "done",
    city: "Mumbai",
    branch: "BKC",
  },
  {
    id: 6,
    tech: "Arjun Sharma",
    date: "2026-03-09",
    status: "done",
    city: "Mumbai",
    branch: "Andheri West",
  },
  {
    id: 7,
    tech: "Arjun Sharma",
    date: "2026-03-10",
    status: "done",
    city: "Mumbai",
    branch: "BKC",
  },
  {
    id: 8,
    tech: "Arjun Sharma",
    date: "2026-03-14",
    status: "done",
    city: "Mumbai",
    branch: "Andheri West",
  },
  {
    id: 9,
    tech: "Vijay Patil",
    date: "2026-03-01",
    status: "done",
    city: "Pune",
    branch: "Viman Nagar",
  },
  {
    id: 10,
    tech: "Vijay Patil",
    date: "2026-03-02",
    status: "done",
    city: "Pune",
    branch: "Hinjewadi",
  },
  {
    id: 11,
    tech: "Vijay Patil",
    date: "2026-03-03",
    status: "pending",
    city: "Pune",
    branch: "Kothrud",
  },
  {
    id: 12,
    tech: "Vijay Patil",
    date: "2026-03-04",
    status: "done",
    city: "Pune",
    branch: "Viman Nagar",
  },
  {
    id: 13,
    tech: "Vijay Patil",
    date: "2026-03-05",
    status: "partial",
    city: "Pune",
    branch: "Pimpri",
  },
  {
    id: 14,
    tech: "Vijay Patil",
    date: "2026-03-09",
    status: "done",
    city: "Pune",
    branch: "Hinjewadi",
  },
  {
    id: 15,
    tech: "Vijay Patil",
    date: "2026-03-14",
    status: "pending",
    city: "Pune",
    branch: "Kothrud",
  },
  {
    id: 16,
    tech: "Ravi Mehta",
    date: "2026-03-01",
    status: "done",
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    id: 17,
    tech: "Ravi Mehta",
    date: "2026-03-02",
    status: "done",
    city: "Mumbai",
    branch: "Dadar",
  },
  {
    id: 18,
    tech: "Ravi Mehta",
    date: "2026-03-04",
    status: "done",
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    id: 19,
    tech: "Ravi Mehta",
    date: "2026-03-09",
    status: "partial",
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    id: 20,
    tech: "Ravi Mehta",
    date: "2026-03-14",
    status: "done",
    city: "Mumbai",
    branch: "Dadar",
  },
  {
    id: 21,
    tech: "Suresh Kumar",
    date: "2026-03-01",
    status: "done",
    city: "Thane",
    branch: "Thane West",
  },
  {
    id: 22,
    tech: "Suresh Kumar",
    date: "2026-03-02",
    status: "partial",
    city: "Thane",
    branch: "Ghodbunder",
  },
  {
    id: 23,
    tech: "Suresh Kumar",
    date: "2026-03-03",
    status: "pending",
    city: "Thane",
    branch: "Majiwada",
  },
  {
    id: 24,
    tech: "Suresh Kumar",
    date: "2026-03-04",
    status: "done",
    city: "Thane",
    branch: "Thane West",
  },
  {
    id: 25,
    tech: "Suresh Kumar",
    date: "2026-03-09",
    status: "done",
    city: "Thane",
    branch: "Ghodbunder",
  },
];

const RAW_TIMESHEETS = [
  {
    date: "2026-03-10",
    tech: "Arjun Sharma",
    inTime: "09:05",
    outTime: "18:10",
    hoursWorked: 9.1,
    calls: 4,
    city: "Mumbai",
    branch: "Andheri West",
  },
  {
    date: "2026-03-11",
    tech: "Arjun Sharma",
    inTime: "09:15",
    outTime: "17:55",
    hoursWorked: 8.7,
    calls: 3,
    city: "Mumbai",
    branch: "BKC",
  },
  {
    date: "2026-03-12",
    tech: "Arjun Sharma",
    inTime: "08:50",
    outTime: "18:30",
    hoursWorked: 9.7,
    calls: 5,
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    date: "2026-03-13",
    tech: "Arjun Sharma",
    inTime: "09:00",
    outTime: "18:00",
    hoursWorked: 9.0,
    calls: 4,
    city: "Mumbai",
    branch: "Dadar",
  },
  {
    date: "2026-03-14",
    tech: "Arjun Sharma",
    inTime: "09:20",
    outTime: "17:45",
    hoursWorked: 8.4,
    calls: 3,
    city: "Mumbai",
    branch: "Andheri West",
  },
  {
    date: "2026-03-10",
    tech: "Vijay Patil",
    inTime: "09:10",
    outTime: "18:05",
    hoursWorked: 8.9,
    calls: 3,
    city: "Pune",
    branch: "Viman Nagar",
  },
  {
    date: "2026-03-11",
    tech: "Vijay Patil",
    inTime: "09:00",
    outTime: "17:50",
    hoursWorked: 8.8,
    calls: 4,
    city: "Pune",
    branch: "Hinjewadi",
  },
  {
    date: "2026-03-10",
    tech: "Ravi Mehta",
    inTime: "09:20",
    outTime: "18:15",
    hoursWorked: 8.9,
    calls: 3,
    city: "Mumbai",
    branch: "Lower Parel",
  },
  {
    date: "2026-03-12",
    tech: "Suresh Kumar",
    inTime: "09:05",
    outTime: "18:00",
    hoursWorked: 8.9,
    calls: 3,
    city: "Thane",
    branch: "Thane West",
  },
];

const RAW_EXPENSES = [
  {
    id: 1,
    tech: "Arjun Sharma",
    date: "2026-03-05",
    amount: 1200,
    status: "approved",
    city: "Mumbai",
    branch: "Andheri West",
    category: "Travel",
  },
  {
    id: 2,
    tech: "Arjun Sharma",
    date: "2026-03-08",
    amount: 800,
    status: "approved",
    city: "Mumbai",
    branch: "BKC",
    category: "Food",
  },
  {
    id: 3,
    tech: "Arjun Sharma",
    date: "2026-03-12",
    amount: 2400,
    status: "pending",
    city: "Mumbai",
    branch: "Lower Parel",
    category: "Equipment",
  },
  {
    id: 4,
    tech: "Vijay Patil",
    date: "2026-03-04",
    amount: 900,
    status: "approved",
    city: "Pune",
    branch: "Viman Nagar",
    category: "Travel",
  },
  {
    id: 5,
    tech: "Vijay Patil",
    date: "2026-03-10",
    amount: 1500,
    status: "pending",
    city: "Pune",
    branch: "Hinjewadi",
    category: "Equipment",
  },
  {
    id: 6,
    tech: "Ravi Mehta",
    date: "2026-03-06",
    amount: 600,
    status: "approved",
    city: "Mumbai",
    branch: "Lower Parel",
    category: "Food",
  },
  {
    id: 7,
    tech: "Suresh Kumar",
    date: "2026-03-07",
    amount: 750,
    status: "approved",
    city: "Thane",
    branch: "Thane West",
    category: "Travel",
  },
];

const PERF_BASE = {
  "Arjun Sharma": {
    salary: 28000,
    commission: 4200,
    leaderRank: 1,
    travelKm: 520,
    leaveDays: 2,
    gpsLogs: [
      {
        time: "09:15",
        lat: 19.07,
        lng: 72.87,
        location: "Office — Andheri West",
        date: "2026-03-14",
      },
      {
        time: "11:30",
        lat: 19.1,
        lng: 72.88,
        location: "TCS HQ — BKC",
        date: "2026-03-14",
      },
      {
        time: "14:00",
        lat: 19.076,
        lng: 72.877,
        location: "Infosys — Lower Parel",
        date: "2026-03-14",
      },
      {
        time: "17:30",
        lat: 19.07,
        lng: 72.87,
        location: "Office — Andheri West",
        date: "2026-03-14",
      },
      {
        time: "09:10",
        lat: 19.07,
        lng: 72.87,
        location: "Office — Andheri West",
        date: "2026-03-13",
      },
      {
        time: "12:00",
        lat: 19.08,
        lng: 72.875,
        location: "Client — Dadar",
        date: "2026-03-13",
      },
    ],
  },
  "Vijay Patil": {
    salary: 25000,
    commission: 3300,
    leaderRank: 2,
    travelKm: 380,
    leaveDays: 1,
    gpsLogs: [
      {
        time: "09:30",
        lat: 18.52,
        lng: 73.85,
        location: "Office — Pune",
        date: "2026-03-14",
      },
      {
        time: "12:00",
        lat: 18.55,
        lng: 73.88,
        location: "Bajaj Finance — Viman Nagar",
        date: "2026-03-14",
      },
    ],
  },
  "Ravi Mehta": {
    salary: 24000,
    commission: 2850,
    leaderRank: 3,
    travelKm: 290,
    leaveDays: 3,
    gpsLogs: [],
  },
  "Suresh Kumar": {
    salary: 22000,
    commission: 2250,
    leaderRank: 4,
    travelKm: 210,
    leaveDays: 0,
    gpsLogs: [],
  },
};

const SALARY_SLIP = {
  basic: 18000,
  hra: 4500,
  conveyance: 1200,
  special: 2300,
  pf: -2160,
  esic: -270,
};
const COMMISSION_SLABS = [
  { slab: "0–10 calls", rate: "₹150/call", calls: 10, earned: 1500 },
  { slab: "11–20 calls", rate: "₹200/call", calls: 10, earned: 2000 },
  { slab: "21+ calls", rate: "₹250/call", calls: 8, earned: 2000 },
];
const TECHNICIANS = Object.keys(PERF_BASE);
const medal = (r) =>
  r === 1 ? "🥇" : r === 2 ? "🥈" : r === 3 ? "🥉" : `#${r}`;

/* ─────────────────────────────────────────────────────────────
   DATE PRESETS
───────────────────────────────────────────────────────────── */
const DATE_PRESETS = [
  {
    key: "today",
    label: "Today",
    range: () => [dayjs().startOf("day"), dayjs().endOf("day")],
  },
  {
    key: "yesterday",
    label: "Yesterday",
    range: () => [
      dayjs().subtract(1, "day").startOf("day"),
      dayjs().subtract(1, "day").endOf("day"),
    ],
  },
  {
    key: "this_week",
    label: "This Week",
    range: () => [dayjs().startOf("week"), dayjs().endOf("week")],
  },
  {
    key: "last_week",
    label: "Last Week",
    range: () => [
      dayjs().subtract(1, "week").startOf("week"),
      dayjs().subtract(1, "week").endOf("week"),
    ],
  },
  {
    key: "this_month",
    label: "This Month",
    range: () => [dayjs().startOf("month"), dayjs().endOf("month")],
  },
  {
    key: "last_month",
    label: "Last Month",
    range: () => [
      dayjs().subtract(1, "month").startOf("month"),
      dayjs().subtract(1, "month").endOf("month"),
    ],
  },
];

function getDateRange(filters) {
  if (filters.customRange?.[0] && filters.customRange?.[1])
    return filters.customRange;
  if (filters.datePreset) {
    const p = DATE_PRESETS.find((x) => x.key === filters.datePreset);
    return p ? p.range() : null;
  }
  return null;
}

function inRange(dateStr, range) {
  if (!range) return true;
  return dayjs(dateStr).isBetween(range[0], range[1], "day", "[]");
}

function applyFilters(records, filters) {
  const range = getDateRange(filters);
  return records.filter((r) => {
    if (range && !inRange(r.date, range)) return false;
    if (filters.city && r.city !== filters.city) return false;
    if (filters.branch && r.branch !== filters.branch) return false;
    return true;
  });
}

function visibleTechs(filters) {
  return TECHNICIANS.filter((name) => {
    if (filters.city && TECH_CITY[name] !== filters.city) return false;
    if (filters.branch && TECH_BRANCH[name] !== filters.branch) return false;
    return true;
  });
}

/* ─────────────────────────────────────────────────────────────
   FILTER BAR
───────────────────────────────────────────────────────────── */
function FilterBar({ filters, onChange, hideLoc = false }) {
  const { datePreset, customRange, city, branch } = filters;
  const branchOptions = city ? BRANCHES[city] || [] : ALL_BRANCHES;
  const activeCount = [datePreset || customRange, city, branch].filter(
    Boolean,
  ).length;

  const reset = () =>
    onChange({ datePreset: null, customRange: null, city: null, branch: null });

  return (
    <Card
      style={{
        borderRadius: 14,
        border: "1px solid #f3f4f6",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
        marginBottom: 20,
      }}
      bodyStyle={{ padding: "14px 18px" }}
    >
      <Flex align="center" justify="space-between" wrap="wrap" gap={12}>
        {/* Label */}
        <Flex align="center" gap={8}>
          <Flex
            align="center"
            justify="center"
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: activeCount ? BRAND : "#f3f4f6",
              color: activeCount ? "#fff" : "#9ca3af",
              fontSize: 15,
            }}
          >
            <FilterOutlined />
          </Flex>
          <Text strong style={{ fontSize: 13 }}>
            Filters
            {activeCount > 0 && (
              <Badge
                count={activeCount}
                size="small"
                style={{ marginLeft: 8, background: BRAND }}
              />
            )}
          </Text>
        </Flex>

        {/* Controls */}
        <Flex wrap="wrap" gap={10} style={{ flex: 1 }}>
          {/* Quick date pills */}
          <Flex gap={5} wrap="wrap" align="center">
            {DATE_PRESETS.map((p) => {
              const active = datePreset === p.key;
              return (
                <button
                  key={p.key}
                  onClick={() =>
                    onChange({
                      ...filters,
                      datePreset: active ? null : p.key,
                      customRange: null,
                    })
                  }
                  style={{
                    padding: "4px 11px",
                    borderRadius: 20,
                    cursor: "pointer",
                    fontSize: 12,
                    fontWeight: 500,
                    border: `1.5px solid ${active ? BRAND : "#e5e7eb"}`,
                    background: active ? BRAND : "#fff",
                    color: active ? "#fff" : "#374151",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.label}
                </button>
              );
            })}
          </Flex>

          {/* Custom range */}
          <RangePicker
            size="small"
            value={customRange}
            allowClear
            onChange={(v) =>
              onChange({ ...filters, customRange: v, datePreset: null })
            }
            style={{ borderRadius: 8 }}
            placeholder={["From", "To"]}
          />

          {/* City + Branch */}
          {!hideLoc && (
            <>
              <Select
                size="small"
                allowClear
                value={city}
                onChange={(v) =>
                  onChange({ ...filters, city: v, branch: null })
                }
                placeholder={
                  <>
                    <EnvironmentOutlined style={{ marginRight: 5 }} />
                    City / Zone
                  </>
                }
                style={{ minWidth: 150 }}
              >
                {CITIES.map((c) => (
                  <Option key={c} value={c}>
                    {c}
                  </Option>
                ))}
              </Select>
              <Select
                size="small"
                allowClear
                value={branch}
                onChange={(v) => onChange({ ...filters, branch: v })}
                placeholder="Site / Branch"
                style={{ minWidth: 160 }}
              >
                {branchOptions.map((b) => (
                  <Option key={b} value={b}>
                    {b}
                  </Option>
                ))}
              </Select>
            </>
          )}
        </Flex>

        {/* Reset */}
        {activeCount > 0 && (
          <Button
            size="small"
            icon={<ReloadOutlined />}
            onClick={reset}
            style={{ borderRadius: 8, fontSize: 12, color: "#6b7280" }}
          >
            Reset
          </Button>
        )}
      </Flex>

      {/* Active chips */}
      {activeCount > 0 && (
        <Flex gap={8} style={{ marginTop: 12 }} wrap="wrap" align="center">
          <Text type="secondary" style={{ fontSize: 11 }}>
            Active:
          </Text>
          {datePreset && (
            <Tag
              closable
              color="magenta"
              onClose={() => onChange({ ...filters, datePreset: null })}
              style={{ borderRadius: 12, fontSize: 11 }}
            >
              <CalendarOutlined style={{ marginRight: 4 }} />
              {DATE_PRESETS.find((p) => p.key === datePreset)?.label}
            </Tag>
          )}
          {customRange && (
            <Tag
              closable
              color="magenta"
              onClose={() => onChange({ ...filters, customRange: null })}
              style={{ borderRadius: 12, fontSize: 11 }}
            >
              <CalendarOutlined style={{ marginRight: 4 }} />
              {customRange[0]?.format("DD MMM")} –{" "}
              {customRange[1]?.format("DD MMM")}
            </Tag>
          )}
          {city && (
            <Tag
              closable
              color="geekblue"
              onClose={() => onChange({ ...filters, city: null, branch: null })}
              style={{ borderRadius: 12, fontSize: 11 }}
            >
              <EnvironmentOutlined style={{ marginRight: 4 }} />
              {city}
            </Tag>
          )}
          {branch && (
            <Tag
              closable
              color="blue"
              onClose={() => onChange({ ...filters, branch: null })}
              style={{ borderRadius: 12, fontSize: 11 }}
            >
              {branch}
            </Tag>
          )}
        </Flex>
      )}
    </Card>
  );
}

/* ─────────────────────────────────────────────────────────────
   SHARED BUILDING BLOCKS
───────────────────────────────────────────────────────────── */
function StatTile({ label, value, color = "#333" }) {
  return (
    <Card
      size="small"
      style={{
        borderRadius: 12,
        textAlign: "center",
        background: `${color}12`,
        border: `1px solid ${color}22`,
      }}
    >
      <Statistic
        title={<Text style={{ fontSize: 11, color: "#888" }}>{label}</Text>}
        value={value}
        valueStyle={{ color, fontSize: 20, fontWeight: 700 }}
      />
    </Card>
  );
}

function GpsTimeline({ logs }) {
  if (!logs.length)
    return (
      <Flex vertical align="center" style={{ padding: "32px 0" }}>
        <EnvironmentOutlined
          style={{ fontSize: 40, color: "#d0d0d0", marginBottom: 10 }}
        />
        <Text type="secondary">No GPS logs for selected filters.</Text>
      </Flex>
    );
  return (
    <div style={{ position: "relative", paddingLeft: 28 }}>
      <div
        style={{
          position: "absolute",
          left: 10,
          top: 8,
          bottom: 8,
          width: 2,
          background: "#f0f0f0",
          borderRadius: 2,
        }}
      />
      {logs.map((log, i) => (
        <Flex
          key={i}
          gap={14}
          style={{ marginBottom: 20, position: "relative" }}
        >
          <div
            style={{
              position: "absolute",
              left: -22,
              top: 5,
              width: 12,
              height: 12,
              borderRadius: "50%",
              background:
                i === 0 ? "#22c55e" : i === logs.length - 1 ? BRAND : "#3b82f6",
              border: "2px solid #fff",
              boxShadow: "0 0 0 2px #e5e7eb",
            }}
          />
          <div>
            <Flex gap={8} align="center">
              <Text strong style={{ fontSize: 12 }}>
                {log.time}
              </Text>
              {log.date && (
                <Tag
                  style={{ fontSize: 10, borderRadius: 6, padding: "0 6px" }}
                >
                  {log.date}
                </Tag>
              )}
            </Flex>
            <Text style={{ fontSize: 13, color: "#374151" }}>
              {log.location}
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 11 }}>
              {log.lat.toFixed(4)}, {log.lng.toFixed(4)}
            </Text>
          </div>
        </Flex>
      ))}
    </div>
  );
}

function TechHeader({ name, callsDone, callsTotal, rank }) {
  const pct = callsTotal ? Math.round((callsDone / callsTotal) * 100) : 0;
  return (
    <div
      style={{
        background: `radial-gradient(
        circle at 50% 0%,
        #701a40 0%,
        #2d0a1a 100%
      )`,
        borderRadius: 16,
        padding: "24px 28px",
        marginBottom: 20,
      }}
    >
      <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
        <Flex align="center" gap={18}>
          <Avatar
            size={60}
            style={{
              background: "rgba(255,255,255,0.2)",
              fontSize: 20,
              fontWeight: 700,
              border: "2px solid rgba(255,255,255,0.4)",
            }}
          >
            {name
              .split(" ")
              .map((w) => w[0])
              .join("")}
          </Avatar>
          <div>
            <Title level={4} style={{ margin: 0, color: "#fff" }}>
              {name}
            </Title>
            <Text style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>
              {TECH_CITY[name]} · {TECH_BRANCH[name]}
            </Text>
          </div>
        </Flex>
        <Flex gap={10} wrap="wrap">
          {[
            {
              label: "Calls Done",
              value: callsDone,
              bg: "#bbf7d0",
              text: "#15803d",
            },
            {
              label: "Rank",
              value: `${medal(rank)} #${rank}`,
              bg: "#fef9c3",
              text: "#a16207",
            },
            {
              label: "Completion",
              value: `${pct}%`,
              bg: "#e0e7ff",
              text: "#4338ca",
            },
          ].map((b) => (
            <div
              key={b.label}
              style={{
                background: b.bg,
                borderRadius: 10,
                padding: "6px 14px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: b.text }}>
                {b.value}
              </div>
              <div style={{ fontSize: 10, color: b.text, opacity: 0.8 }}>
                {b.label}
              </div>
            </div>
          ))}
        </Flex>
      </Flex>
    </div>
  );
}

function SectionCard({
  icon,
  label,
  color,
  isOpen,
  onToggle,
  children,
  isDrawer,
}) {
  return (
    <Card
      hoverable={!isOpen}
      onClick={onToggle}
      style={{
        borderRadius: 14,
        cursor: "pointer",
        transition: "all 0.2s",
        border: isOpen ? `1.5px solid ${color}` : "1px solid #f3f4f6",
        boxShadow: isOpen
          ? `0 8px 28px ${color}28`
          : "0 2px 12px rgba(0,0,0,0.06)",
      }}
    >
      <Flex align="center" justify="space-between">
        <Flex align="center" gap={12}>
          <Flex
            align="center"
            justify="center"
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: isOpen ? color : `${color}18`,
              color: isOpen ? "#fff" : color,
              fontSize: 18,
              flexShrink: 0,
              transition: "all 0.2s",
            }}
          >
            {icon}
          </Flex>
          <div>
            <Text
              strong
              style={{ fontSize: 14, color: isOpen ? color : "#1f2937" }}
            >
              {label}
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: 11 }}>
              {isDrawer
                ? "Opens side panel"
                : isOpen
                  ? "Click to collapse"
                  : "Click to expand"}
            </Text>
          </div>
        </Flex>
        {isDrawer ? (
          <ArrowRightOutlined style={{ color: "#9ca3af", fontSize: 12 }} />
        ) : isOpen ? (
          <UpOutlined style={{ color, fontSize: 12 }} />
        ) : (
          <DownOutlined style={{ color: "#9ca3af", fontSize: 12 }} />
        )}
      </Flex>
      {isOpen && !isDrawer && (
        <>
          <Divider style={{ margin: "14px 0 10px" }} />
          <div onClick={(e) => e.stopPropagation()}>{children}</div>
        </>
      )}
    </Card>
  );
}

/* ─────────────────────────────────────────────────────────────
   TECHNICIAN PANEL
───────────────────────────────────────────────────────────── */
function TechnicianPanel({ techName, showSalary, filters }) {
  const [open, setOpen] = useState(null);
  const [commOpen, setComm] = useState(false);
  const base = PERF_BASE[techName] ?? PERF_BASE[TECHNICIANS[0]];

  const toggle = (key) => setOpen((p) => (p === key ? null : key));

  const fCalls = useMemo(
    () =>
      applyFilters(
        RAW_CALLS.filter((c) => c.tech === techName),
        filters,
      ),
    [techName, filters],
  );
  const fTS = useMemo(
    () =>
      applyFilters(
        RAW_TIMESHEETS.filter((r) => r.tech === techName),
        filters,
      ),
    [techName, filters],
  );
  const fGps = useMemo(() => {
    const range = getDateRange(filters);
    return range
      ? base.gpsLogs.filter((g) => g.date && inRange(g.date, range))
      : base.gpsLogs;
  }, [base.gpsLogs, filters]);

  const done = fCalls.filter((c) => c.status === "done").length;
  const partial = fCalls.filter((c) => c.status === "partial").length;
  const pending = fCalls.filter((c) => c.status === "pending").length;
  const total = fCalls.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const hours = fTS.reduce((s, r) => s + r.hoursWorked, 0).toFixed(1);

  const leaderboard = useMemo(
    () =>
      TECHNICIANS.map((name) => {
        const fc = applyFilters(
          RAW_CALLS.filter((c) => c.tech === name),
          filters,
        );
        return {
          name,
          calls: fc.filter((c) => c.status === "done").length,
          pending: fc.filter((c) => c.status === "pending").length,
        };
      })
        .sort((a, b) => b.calls - a.calls)
        .map((r, i) => ({ ...r, rank: i + 1 })),
    [filters],
  );

  const myRank =
    leaderboard.find((r) => r.name === techName)?.rank || base.leaderRank;

  return (
    <Flex vertical gap={16}>
      <TechHeader
        name={techName}
        callsDone={done}
        callsTotal={total || 1}
        rank={myRank}
      />

      {total === 0 && (
        <Card
          style={{ borderRadius: 14, padding: "20px 0", textAlign: "center" }}
        >
          <Empty description="No records match the selected filters" />
        </Card>
      )}

      <Row gutter={[12, 12]}>
        {/* Report Card */}
        <Col xs={24} sm={12} lg={8}>
          <SectionCard
            icon={<BarChartOutlined />}
            label="Report Card"
            color="#3b82f6"
            isOpen={open === "report"}
            onToggle={() => toggle("report")}
          >
            <Row gutter={[10, 10]}>
              <Col xs={8}>
                <StatTile label="Done" value={done} color="#16a34a" />
              </Col>
              <Col xs={8}>
                <StatTile label="Partial" value={partial} color="#2563eb" />
              </Col>
              <Col xs={8}>
                <StatTile label="Pending" value={pending} color="#ea580c" />
              </Col>
              <Col xs={24}>
                <Flex justify="space-between" style={{ marginBottom: 4 }}>
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Completion
                  </Text>
                  <Text strong style={{ fontSize: 12, color: BRAND }}>
                    {pct}%
                  </Text>
                </Flex>
                <Progress percent={pct} strokeColor={BRAND} size="small" />
              </Col>
              {[
                { label: "Hours Logged", value: `${hours}h` },
                { label: "Travel", value: `${base.travelKm} km` },
                { label: "Leave Taken", value: `${base.leaveDays} days` },
                { label: "City", value: TECH_CITY[techName] },
                { label: "Branch", value: TECH_BRANCH[techName] },
              ].map((r) => (
                <Col xs={24} key={r.label}>
                  <Flex
                    justify="space-between"
                    style={{
                      padding: "4px 0",
                      borderBottom: "1px solid #f3f4f6",
                    }}
                  >
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {r.label}
                    </Text>
                    <Text strong style={{ fontSize: 12 }}>
                      {r.value}
                    </Text>
                  </Flex>
                </Col>
              ))}
            </Row>
          </SectionCard>
        </Col>

        {/* Timesheet */}
        <Col xs={24} sm={12} lg={8}>
          <SectionCard
            icon={<ClockCircleOutlined />}
            label="Timesheet"
            color="#0891b2"
            isOpen={open === "timesheet"}
            onToggle={() => toggle("timesheet")}
          >
            {fTS.length === 0 ? (
              <Empty description="No entries for this filter" />
            ) : (
              <Table
                dataSource={fTS}
                rowKey={(_, i) => i}
                size="small"
                pagination={false}
                columns={[
                  {
                    title: "Date",
                    dataIndex: "date",
                    render: (d) => dayjs(d).format("DD MMM"),
                  },
                  { title: "In", dataIndex: "inTime" },
                  { title: "Out", dataIndex: "outTime" },
                  {
                    title: "Hrs",
                    dataIndex: "hoursWorked",
                    render: (h) => `${h}h`,
                  },
                  {
                    title: "Calls",
                    dataIndex: "calls",
                    render: (c) => <Tag color="blue">{c}</Tag>,
                  },
                  {
                    title: "Branch",
                    dataIndex: "branch",
                    render: (b) => <Tag style={{ fontSize: 10 }}>{b}</Tag>,
                  },
                ]}
              />
            )}
          </SectionCard>
        </Col>

        {/* GPS */}
        <Col xs={24} sm={12} lg={8}>
          <SectionCard
            icon={<EnvironmentOutlined />}
            label="GPS Tracker"
            color="#dc2626"
            isOpen={open === "gps"}
            onToggle={() => toggle("gps")}
          >
            <GpsTimeline logs={fGps} />
          </SectionCard>
        </Col>

        {/* Leaderboard */}
        <Col xs={24} sm={12} lg={8}>
          <SectionCard
            icon={<TrophyOutlined />}
            label="Leaderboard"
            color="#d97706"
            isOpen={open === "leader"}
            onToggle={() => toggle("leader")}
          >
            <Table
              dataSource={leaderboard}
              rowKey="rank"
              size="small"
              pagination={false}
              columns={[
                {
                  title: "",
                  dataIndex: "rank",
                  width: 40,
                  render: (r) => medal(r),
                },
                {
                  title: "Name",
                  dataIndex: "name",
                  render: (n) => (
                    <Text
                      strong={n === techName}
                      style={{ color: n === techName ? BRAND : undefined }}
                    >
                      {n}
                      {n === techName ? " ← you" : ""}
                    </Text>
                  ),
                },
                {
                  title: "Done",
                  dataIndex: "calls",
                  render: (c) => <Tag color="green">{c}</Tag>,
                },
                {
                  title: "Pending",
                  dataIndex: "pending",
                  render: (p) => <Tag color="orange">{p}</Tag>,
                },
              ]}
            />
          </SectionCard>
        </Col>

        {/* Salary — manager only */}
        {showSalary && (
          <Col xs={24} sm={12} lg={8}>
            <SectionCard
              icon={<DollarOutlined />}
              label="Salary Slip"
              color="#7c3aed"
              isOpen={open === "salary"}
              onToggle={() => toggle("salary")}
            >
              {Object.entries(SALARY_SLIP).map(([k, v]) => (
                <Flex
                  key={k}
                  justify="space-between"
                  style={{
                    padding: "6px 0",
                    borderBottom: "1px solid #f3f4f6",
                  }}
                >
                  <Text
                    style={{
                      textTransform: "capitalize",
                      color: "#4b5563",
                      fontSize: 13,
                    }}
                  >
                    {k.replace(/([A-Z])/g, " $1")}
                  </Text>
                  <Text
                    style={{
                      color: v < 0 ? "#dc2626" : "#16a34a",
                      fontWeight: 600,
                    }}
                  >
                    {v < 0
                      ? `-₹${Math.abs(v).toLocaleString("en-IN")}`
                      : `+₹${v.toLocaleString("en-IN")}`}
                  </Text>
                </Flex>
              ))}
              <Flex justify="space-between" style={{ paddingTop: 12 }}>
                <Text strong>Net Pay</Text>
                <Text strong style={{ color: BRAND, fontSize: 16 }}>
                  ₹
                  {Object.values(SALARY_SLIP)
                    .reduce((s, v) => s + v, 0)
                    .toLocaleString("en-IN")}
                </Text>
              </Flex>
            </SectionCard>
          </Col>
        )}

        {/* Commission */}
        <Col xs={24} sm={12} lg={8}>
          <SectionCard
            icon={<GiftOutlined />}
            label="Commission"
            color="#0d9488"
            isOpen={false}
            onToggle={() => setComm(true)}
            isDrawer
          />
        </Col>
      </Row>

      <Drawer
        title={`Commission — ${techName}`}
        open={commOpen}
        onClose={() => setComm(false)}
        width={420}
      >
        <Card
          bordered={false}
          style={{
            background: BRAND_LIGHT,
            borderRadius: 12,
            marginBottom: 20,
          }}
        >
          <Statistic
            title="Total Commission This Period"
            value={`₹${base.commission.toLocaleString("en-IN")}`}
            valueStyle={{ color: BRAND, fontSize: 28, fontWeight: 700 }}
          />
        </Card>
        <Title level={5} style={{ marginBottom: 12 }}>
          Commission Slabs
        </Title>
        <Table
          dataSource={COMMISSION_SLABS}
          rowKey="slab"
          size="small"
          pagination={false}
          columns={[
            { title: "Slab", dataIndex: "slab" },
            { title: "Rate", dataIndex: "rate" },
            { title: "Calls", dataIndex: "calls", align: "center" },
            {
              title: "Earned",
              dataIndex: "earned",
              align: "right",
              render: (v) => `₹${v.toLocaleString("en-IN")}`,
            },
          ]}
        />
        <Card
          size="small"
          style={{ marginTop: 16, background: "#f9fafb", borderRadius: 10 }}
        >
          <Flex justify="space-between">
            <Text strong>Total Earned</Text>
            <Text strong style={{ color: BRAND, fontSize: 15 }}>
              ₹
              {COMMISSION_SLABS.reduce(
                (s, c) => s + c.earned,
                0,
              ).toLocaleString("en-IN")}
            </Text>
          </Flex>
        </Card>
      </Drawer>
    </Flex>
  );
}

/* ─────────────────────────────────────────────────────────────
   MANAGER — SITE OVERVIEW
───────────────────────────────────────────────────────────── */
function SiteOverviewTab({ filters }) {
  const [expanded, setExpanded] = useState(null);

  const fCalls = useMemo(() => applyFilters(RAW_CALLS, filters), [filters]);
  const fExp = useMemo(() => applyFilters(RAW_EXPENSES, filters), [filters]);
  const techs = useMemo(() => visibleTechs(filters), [filters]);

  const done = fCalls.filter((c) => c.status === "done").length;
  const partial = fCalls.filter((c) => c.status === "partial").length;
  const pending = fCalls.filter((c) => c.status === "pending").length;
  const total = fCalls.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const expTotal = fExp.reduce((s, e) => s + e.amount, 0);
  const expApproved = fExp
    .filter((e) => e.status === "approved")
    .reduce((s, e) => s + e.amount, 0);
  const expPending = fExp
    .filter((e) => e.status === "pending")
    .reduce((s, e) => s + e.amount, 0);

  const techRows = useMemo(
    () =>
      techs.map((name) => {
        const tc = fCalls.filter((c) => c.tech === name);
        const d = tc.filter((c) => c.status === "done").length;
        const p = tc.filter((c) => c.status === "pending").length;
        const t = tc.length;
        return {
          name,
          callsDone: d,
          callsPending: p,
          callsTotal: t,
          city: TECH_CITY[name],
          branch: TECH_BRANCH[name],
        };
      }),
    [fCalls, techs],
  );

  const SECTIONS = [
    {
      key: "calls",
      label: "Service Calls",
      icon: <PhoneOutlined />,
      color: "#be3455",
      kpis: [
        { label: "Total", value: total, color: "#374151" },
        { label: "Done", value: done, color: "#16a34a" },
        { label: "Partial", value: partial, color: "#2563eb" },
        { label: "Pending", value: pending, color: "#ea580c" },
      ],
      detail: (
        <Flex vertical gap={12}>
          <Row gutter={[10, 10]}>
            {[
              { label: "Total", value: total, color: "#be3455" },
              { label: "Done", value: done, color: "#16a34a" },
              { label: "Partial", value: partial, color: "#2563eb" },
              { label: "Pending", value: pending, color: "#ea580c" },
            ].map((s) => (
              <Col xs={12} key={s.label}>
                <StatTile {...s} />
              </Col>
            ))}
          </Row>
          <Flex justify="space-between">
            <Text type="secondary" style={{ fontSize: 12 }}>
              Completion
            </Text>
            <Text strong style={{ fontSize: 12 }}>
              {pct}%
            </Text>
          </Flex>
          <Progress percent={pct} strokeColor={BRAND} size="small" />
        </Flex>
      ),
    },
    {
      key: "expense",
      label: "Expenses",
      icon: <DollarOutlined />,
      color: "#065f46",
      kpis: [
        {
          label: "Total",
          value: `₹${(expTotal / 1000).toFixed(1)}k`,
          color: "#374151",
        },
        {
          label: "Approved",
          value: `₹${(expApproved / 1000).toFixed(1)}k`,
          color: "#16a34a",
        },
        {
          label: "Pending",
          value: `₹${(expPending / 1000).toFixed(1)}k`,
          color: "#ea580c",
        },
      ],
      detail: (
        <Row gutter={[10, 10]}>
          {[
            {
              label: "Submitted",
              value: `₹${expTotal.toLocaleString("en-IN")}`,
              color: "#065f46",
            },
            {
              label: "Approved",
              value: `₹${expApproved.toLocaleString("en-IN")}`,
              color: "#16a34a",
            },
            {
              label: "Pending",
              value: `₹${expPending.toLocaleString("en-IN")}`,
              color: "#ea580c",
            },
          ].map((s) => (
            <Col xs={24} sm={8} key={s.label}>
              <StatTile {...s} />
            </Col>
          ))}
        </Row>
      ),
    },
  ];

  return (
    <Flex vertical gap={24}>
      {/* KPI row */}
      <Row gutter={[14, 14]}>
        {[
          {
            label: "Total Calls",
            value: total,
            sub: `${done} done`,
            color: BRAND,
            icon: <PhoneOutlined />,
          },
          {
            label: "Completion",
            value: `${pct}%`,
            sub: "of all calls",
            color: "#16a34a",
            icon: <CheckCircleOutlined />,
          },
          {
            label: "Pending",
            value: pending,
            sub: "need action",
            color: "#ea580c",
            icon: <ClockCircleOutlined />,
          },
          {
            label: "Expenses",
            value: `₹${(expTotal / 1000).toFixed(1)}k`,
            sub: `₹${(expPending / 1000).toFixed(1)}k pending`,
            color: "#92400e",
            icon: <DollarOutlined />,
          },
          {
            label: "Technicians",
            value: techs.length,
            sub: "in scope",
            color: "#1e3a5f",
            icon: <TeamOutlined />,
          },
        ].map((k) => (
          <Col
            xs={12}
            sm={8}
            md={(24 / 5) | 0}
            key={k.label}
            style={{ minWidth: 120 }}
          >
            <Card
              style={{
                borderRadius: 14,
                border: "none",
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                height: "100%",
              }}
            >
              <Flex align="center" gap={8} style={{ marginBottom: 6 }}>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: `${k.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: k.color,
                    fontSize: 15,
                  }}
                >
                  {k.icon}
                </div>
                <Text style={{ fontSize: 11, color: "#6b7280" }}>
                  {k.label}
                </Text>
              </Flex>
              <div style={{ fontSize: 22, fontWeight: 800, color: k.color }}>
                {k.value}
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>
                {k.sub}
              </Text>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Category breakdown */}
      <Row gutter={[14, 14]}>
        {SECTIONS.map((s) => {
          const isA = expanded === s.key;
          return (
            <Col xs={24} sm={12} key={s.key}>
              <Card
                hoverable
                onClick={() => setExpanded(isA ? null : s.key)}
                style={{
                  borderRadius: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  border: isA ? `1.5px solid ${s.color}` : "1px solid #f3f4f6",
                  borderTop: `3px solid ${s.color}`,
                  boxShadow: isA
                    ? `0 6px 20px ${s.color}28`
                    : "0 2px 10px rgba(0,0,0,0.06)",
                }}
              >
                <Flex
                  align="center"
                  gap={10}
                  style={{ marginBottom: isA ? 12 : 0 }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: s.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 17,
                    }}
                  >
                    {s.icon}
                  </div>
                  <Text strong style={{ fontSize: 14 }}>
                    {s.label}
                  </Text>
                  <div style={{ marginLeft: "auto" }}>
                    {isA ? (
                      <UpOutlined style={{ color: s.color, fontSize: 11 }} />
                    ) : (
                      <DownOutlined
                        style={{ color: "#9ca3af", fontSize: 11 }}
                      />
                    )}
                  </div>
                </Flex>
                {!isA && (
                  <Flex vertical gap={5} style={{ marginTop: 10 }}>
                    {s.kpis.map((k) => (
                      <Flex key={k.label} justify="space-between">
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {k.label}
                        </Text>
                        <Text strong style={{ fontSize: 12, color: k.color }}>
                          {k.value}
                        </Text>
                      </Flex>
                    ))}
                  </Flex>
                )}
                {isA && (
                  <>
                    <Divider style={{ margin: "10px 0" }} />
                    <div onClick={(e) => e.stopPropagation()}>{s.detail}</div>
                  </>
                )}
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Expense log */}
      <Card
        style={{
          borderRadius: 16,
          border: "none",
          boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
        }}
      >
        <Flex
          align="center"
          justify="space-between"
          style={{ marginBottom: 14 }}
        >
          <Title level={5} style={{ margin: 0 }}>
            Expense Log
          </Title>
          <Tag color="volcano">{fExp.length} records</Tag>
        </Flex>
        {fExp.length === 0 ? (
          <Empty description="No expense records for selected filters" />
        ) : (
          <Table
            dataSource={fExp}
            rowKey="id"
            size="small"
            pagination={false}
            scroll={{ x: 680 }}
            columns={[
              {
                title: "Date",
                dataIndex: "date",
                render: (d) => dayjs(d).format("DD MMM YY"),
              },
              { title: "Tech", dataIndex: "tech" },
              { title: "Category", dataIndex: "category" },
              {
                title: "City",
                dataIndex: "city",
                render: (c) => <Tag color="blue">{c}</Tag>,
              },
              {
                title: "Branch",
                dataIndex: "branch",
                render: (b) => <Tag>{b}</Tag>,
              },
              {
                title: "Amount",
                dataIndex: "amount",
                align: "right",
                render: (v) => `₹${v.toLocaleString("en-IN")}`,
              },
              {
                title: "Status",
                dataIndex: "status",
                render: (s) => (
                  <Tag color={s === "approved" ? "green" : "orange"}>{s}</Tag>
                ),
              },
            ]}
          />
        )}
      </Card>

      {/* Technician summary */}
      <Card
        style={{
          borderRadius: 16,
          border: "none",
          boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
        }}
      >
        <Flex
          align="center"
          justify="space-between"
          style={{ marginBottom: 14 }}
        >
          <Title level={5} style={{ margin: 0 }}>
            Technician Summary
          </Title>
          <Tag color="purple">{techs.length} technicians</Tag>
        </Flex>
        {techRows.length === 0 ? (
          <Empty description="No technicians in selected location" />
        ) : (
          <Table
            dataSource={techRows}
            rowKey="name"
            size="small"
            pagination={false}
            scroll={{ x: 680 }}
            columns={[
              {
                title: "Technician",
                dataIndex: "name",
                render: (n) => (
                  <Flex align="center" gap={10}>
                    <Avatar
                      size={30}
                      style={{
                        background: BRAND,
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {n
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </Avatar>
                    <Text strong>{n}</Text>
                  </Flex>
                ),
              },
              {
                title: "City",
                dataIndex: "city",
                render: (c) => <Tag color="blue">{c}</Tag>,
              },
              {
                title: "Branch",
                dataIndex: "branch",
                render: (b) => <Tag>{b}</Tag>,
              },
              {
                title: "Done",
                dataIndex: "callsDone",
                width: 70,
                align: "center",
                render: (v) => <Tag color="green">{v}</Tag>,
              },
              {
                title: "Pending",
                dataIndex: "callsPending",
                width: 80,
                align: "center",
                render: (v) => <Tag color="orange">{v}</Tag>,
              },
              {
                title: "Total",
                dataIndex: "callsTotal",
                width: 65,
                align: "center",
              },
              {
                title: "Completion",
                width: 150,
                render: (_, r) => {
                  const p = r.callsTotal
                    ? Math.round((r.callsDone / r.callsTotal) * 100)
                    : 0;
                  return (
                    <Progress percent={p} size="small" strokeColor={BRAND} />
                  );
                },
              },
            ]}
          />
        )}
      </Card>
    </Flex>
  );
}

/* ─────────────────────────────────────────────────────────────
   MANAGER — TECHNICIAN REPORTS
───────────────────────────────────────────────────────────── */
function TechReportsTab({ filters }) {
  const techs = useMemo(() => visibleTechs(filters), [filters]);
  const [selected, setSelected] = useState(TECHNICIANS[0]);
  const activeTech = techs.includes(selected)
    ? selected
    : techs[0] || TECHNICIANS[0];

  return (
    <Flex vertical gap={20}>
      {techs.length === 0 ? (
        <Card
          style={{ borderRadius: 14, padding: "32px 0", textAlign: "center" }}
        >
          <Empty description="No technicians match the selected location filters" />
        </Card>
      ) : (
        <>
          <Card
            style={{
              borderRadius: 14,
              border: "1px solid #f3f4f6",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            }}
          >
            <Flex
              align="center"
              justify="space-between"
              style={{ marginBottom: 12 }}
            >
              <Text strong style={{ fontSize: 13, color: "#374151" }}>
                Select Technician
              </Text>
              {techs.length < TECHNICIANS.length && (
                <Tag color="orange" style={{ fontSize: 11 }}>
                  {techs.length} of {TECHNICIANS.length} shown
                </Tag>
              )}
            </Flex>
            <Row gutter={[10, 10]}>
              {techs.map((name) => {
                const fc = applyFilters(
                  RAW_CALLS.filter((c) => c.tech === name),
                  filters,
                );
                const d = fc.filter((c) => c.status === "done").length;
                const t = fc.length;
                const p = t ? Math.round((d / t) * 100) : 0;
                const sel = activeTech === name;
                return (
                  <Col xs={24} sm={12} md={6} key={name}>
                    <Card
                      hoverable
                      onClick={() => setSelected(name)}
                      style={{
                        borderRadius: 12,
                        cursor: "pointer",
                        border: sel
                          ? `2px solid ${BRAND}`
                          : "1px solid #e5e7eb",
                        background: sel ? BRAND_LIGHT : "#fff",
                        transition: "all 0.18s",
                      }}
                      bodyStyle={{ padding: "12px 14px" }}
                    >
                      <Flex align="center" gap={10}>
                        <Avatar
                          size={36}
                          style={{
                            background: sel ? BRAND : "#9ca3af",
                            fontSize: 13,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {name
                            .split(" ")
                            .map((w) => w[0])
                            .join("")}
                        </Avatar>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <Text
                            strong
                            style={{
                              fontSize: 13,
                              color: sel ? BRAND : "#1f2937",
                              display: "block",
                            }}
                          >
                            {name}
                          </Text>
                          <Flex gap={4}>
                            <Text style={{ fontSize: 10, color: "#6b7280" }}>
                              {TECH_CITY[name]}
                            </Text>
                            <Text style={{ fontSize: 10, color: "#6b7280" }}>
                              ·
                            </Text>
                            <Text style={{ fontSize: 10, color: "#6b7280" }}>
                              {d} calls
                            </Text>
                          </Flex>
                        </div>
                        <div style={{ flexShrink: 0, textAlign: "right" }}>
                          <div
                            style={{
                              fontSize: 14,
                              fontWeight: 700,
                              color: sel ? BRAND : "#374151",
                            }}
                          >
                            {p}%
                          </div>
                          <Progress
                            percent={p}
                            size="small"
                            strokeColor={BRAND}
                            showInfo={false}
                            style={{ width: 46 }}
                          />
                        </div>
                      </Flex>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          </Card>
          <TechnicianPanel
            techName={activeTech}
            showSalary={true}
            filters={filters}
          />
        </>
      )}
    </Flex>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROOT
───────────────────────────────────────────────────────────── */
export default function Performance({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const defaultTech =
    resolvedRole === "technician"
      ? PERF_BASE[user?.name]
        ? user.name
        : TECHNICIANS[0]
      : TECHNICIANS[0];
  const backPath =
    resolvedRole === "manager" ? cp("/manager/home") : cp("/technician/home");

  const [filters, setFilters] = useState({
    datePreset: null,
    customRange: null,
    city: null,
    branch: null,
  });

  /* Technician view */
  if (resolvedRole === "technician") {
    const techFilters = { ...filters, city: null, branch: null }; // location filters not applicable to own view
    return (
      <AppLayout>
        <PageShell
          title="My Performance"
          subtitle="Your personal performance dashboard"
          backPath={backPath}
          accentColor={BRAND}
        >
          <div style={{ maxWidth: 900, width: "100%" }}>
            <FilterBar
              filters={techFilters}
              onChange={(f) => setFilters({ ...f, city: null, branch: null })}
              hideLoc
            />
            <TechnicianPanel
              techName={defaultTech}
              showSalary={false}
              filters={techFilters}
            />
          </div>
        </PageShell>
      </AppLayout>
    );
  }

  /* Manager view */
  return (
    <AppLayout>
      <PageShell
        title="Performance"
        subtitle="Site-wide overview & technician reports"
        backPath={backPath}
        accentColor={BRAND}
      >
        <Card
          bordered={false}
          style={{
            borderRadius: 16,
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            width: "100%",
          }}
        >
          <FilterBar filters={filters} onChange={setFilters} />
          <Tabs
            defaultActiveKey="overview"
            size="large"
            tabBarStyle={{
              marginBottom: 24,
              borderBottom: "2px solid #f0f0f0",
            }}
            tabBarGutter={32}
            items={[
              {
                key: "overview",
                label: (
                  <Flex align="center" gap={6}>
                    <GlobalOutlined />
                    <span>Site Overview</span>
                  </Flex>
                ),
                children: (
                  <div style={{ paddingBottom: 8 }}>
                    <SiteOverviewTab filters={filters} />
                  </div>
                ),
              },
              {
                key: "reports",
                label: (
                  <Flex align="center" gap={6}>
                    <UserOutlined />
                    <span>Technician Reports</span>
                  </Flex>
                ),
                children: (
                  <div style={{ paddingBottom: 8 }}>
                    <TechReportsTab filters={filters} />
                  </div>
                ),
              },
            ]}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}
