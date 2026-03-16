import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Tag,
  Space,
  Card,
  Typography,
  Flex,
  Row,
  Col,
  message,
  Badge,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;
const { Text } = Typography;
const BRAND = "#701a40";

const COLOR_OPTIONS = [
  { label: "Hot", value: "red", color: "#e74c3c" },
  { label: "Warm", value: "orange", color: "#e67e22" },
  { label: "Cold", value: "blue", color: "#2980b9" },
  { label: "Closed", value: "green", color: "#27ae60" },
];

const TECHNICIANS = [
  "Arjun Sharma",
  "Vijay Patil",
  "Ravi Mehta",
  "Suresh Kumar",
];

/* Handled By — top-level people responsible for the lead */
const HANDLED_BY = [
  "Arjun Sharma",
  "Vijay Patil",
  "Ravi Mehta",
  "Suresh Kumar",
];

const MOCK = [
  {
    id: 1,
    date: "2026-03-14",
    company: "Reliance Jio",
    person: "Sunil Mehta",
    contact1: "9800000001",
    contact2: "9800000002",
    email: "sunil@jio.com",
    address: "BKC, Mumbai",
    interestedFor: "Server Setup",
    followDate: "2026-03-18",
    handledBy: "Sales Manager",
    technician: "Arjun Sharma",
    response: "Interested",
    description: "Needs 4 rack servers",
    colorCode: "red",
    orderValue: "450000",
  },
  {
    id: 2,
    date: "2026-03-15",
    company: "Bajaj Finance",
    person: "Priya Shah",
    contact1: "9700000001",
    contact2: "",
    email: "priya@bajaj.com",
    address: "Viman Nagar, Pune",
    interestedFor: "Laptop Batch",
    followDate: "2026-03-20",
    handledBy: "Manager",
    technician: "Vijay Patil",
    response: "Call back",
    description: "20 laptops for team",
    colorCode: "orange",
    orderValue: "320000",
  },
  {
    id: 3,
    date: "2026-03-16",
    company: "HDFC Bank",
    person: "Rohit Gupta",
    contact1: "9600000001",
    contact2: "9600000002",
    email: "rohit@hdfc.com",
    address: "Lower Parel, Mumbai",
    interestedFor: "Firewall",
    followDate: "2026-03-17",
    handledBy: "CEO",
    technician: "Ravi Mehta",
    response: "Demo needed",
    description: "Wants live demo",
    colorCode: "blue",
    orderValue: "180000",
  },
];

const DATE_FILTERS = [
  "Today",
  "Yesterday",
  "This Week",
  "This Month",
  "Custom",
];

function getDateRange(filter, custom) {
  const today = dayjs().startOf("day");
  if (filter === "Today") return [today, today.endOf("day")];
  if (filter === "Yesterday")
    return [today.subtract(1, "day"), today.subtract(1, "day").endOf("day")];
  if (filter === "This Week")
    return [today.startOf("week"), today.endOf("week")];
  if (filter === "This Month")
    return [today.startOf("month"), today.endOf("month")];
  if (filter === "Custom" && custom?.[0] && custom?.[1])
    return [custom[0].startOf("day"), custom[1].endOf("day")];
  return [null, null];
}

export default function Enquiry({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const [data, setData] = useState(MOCK);
  const [modalOpen, setModal] = useState(false);
  const [dateFilter, setDateF] = useState("All");
  const [customRange, setCustom] = useState([null, null]);
  const [form] = Form.useForm();

  const [start, end] = getDateRange(dateFilter, customRange);
  const filtered = data.filter((r) => {
    if (!start) return true;
    const d = dayjs(r.date);
    return (
      (d.isAfter(start) || d.isSame(start)) &&
      (d.isBefore(end) || d.isSame(end))
    );
  });

  const handleAdd = (values) => {
    setData((p) => [
      ...p,
      {
        ...values,
        id: p.length + 1,
        date: values.date?.format("YYYY-MM-DD"),
        followDate: values.followDate?.format("YYYY-MM-DD"),
      },
    ]);
    message.success("Enquiry added!");
    setModal(false);
    form.resetFields();
  };

  const columns = [
    { title: "Sr", dataIndex: "id", width: 50 },
    {
      title: "Date",
      dataIndex: "date",
      width: 100,
      render: (d) => dayjs(d).format("DD/MM/YY"),
    },
    { title: "Company", dataIndex: "company", width: 160 },
    { title: "Name", dataIndex: "person", width: 130 },
    { title: "Contact 1", dataIndex: "contact1", width: 115 },
    { title: "Address", dataIndex: "address", width: 170 },
    { title: "Interested For", dataIndex: "interestedFor", width: 140 },
    {
      title: "Follow Date",
      dataIndex: "followDate",
      width: 105,
      render: (d) => dayjs(d).format("DD/MM/YY"),
    },
    { title: "Handled By", dataIndex: "handledBy", width: 130 },
    { title: "Technician", dataIndex: "technician", width: 130 },
    { title: "Response", dataIndex: "response", width: 120 },
    { title: "Description", dataIndex: "description", width: 180 },
    {
      title: "Color",
      dataIndex: "colorCode",
      width: 90,
      render: (c) => {
        const opt = COLOR_OPTIONS.find((o) => o.value === c);
        return <Tag color={opt?.color}>{opt?.label}</Tag>;
      },
    },
    {
      title: "Order Value",
      dataIndex: "orderValue",
      width: 115,
      render: (v) => `₹${Number(v).toLocaleString("en-IN")}`,
    },
  ];

  const backPath =
    resolvedRole === "manager" ? cp("/manager/home") : cp("/technician/home");

  return (
    <AppLayout>
      <PageShell
        title="Enquiry"
        subtitle="Track all sales enquiries and follow-ups"
        backPath={backPath}
        accentColor="#1abc9c"
      >
        <Card
          bordered={false}
          style={{
            width: "100%",
            maxWidth: 1200,
            margin: "0 auto",
            borderRadius: 16,
            boxShadow: "0 6px 24px rgba(0,0,0,0.08)",
          }}
        >
          {/* Toolbar */}
          <Flex
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={12}
            style={{ marginBottom: 16 }}
          >
            <Space wrap>
              <Text style={{ fontWeight: 600, color: "#555" }}>Filter:</Text>
              {["All", ...DATE_FILTERS].map((f) => (
                <Button
                  key={f}
                  size="small"
                  type={dateFilter === f ? "primary" : "default"}
                  onClick={() => setDateF(f)}
                  style={
                    dateFilter === f
                      ? { background: BRAND, borderColor: BRAND }
                      : {}
                  }
                >
                  {f}
                </Button>
              ))}
              {dateFilter === "Custom" && (
                <DatePicker.RangePicker
                  size="small"
                  onChange={(d) => setCustom(d || [null, null])}
                  format="DD/MM/YYYY"
                />
              )}
            </Space>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{ background: BRAND, borderColor: BRAND }}
              onClick={() => setModal(true)}
            >
              Add Enquiry
            </Button>
          </Flex>

          <Table
            dataSource={filtered}
            columns={columns}
            rowKey="id"
            scroll={{ x: 1500 }}
            pagination={{ pageSize: 10, showSizeChanger: true }}
          />
        </Card>

        {/* Add Modal */}
        <Modal
          title="Add New Enquiry"
          open={modalOpen}
          onOk={() => form.submit()}
          onCancel={() => {
            setModal(false);
            form.resetFields();
          }}
          okText="Add"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          width={720}
          destroyOnClose
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAdd}
            style={{ marginTop: 12 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Enquiry Date"
                  name="date"
                  rules={[{ required: true }]}
                >
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Company Name"
                  name="company"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Company name" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Person Name"
                  name="person"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Contact person" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Contact 1"
                  name="contact1"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Primary number" maxLength={10} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Contact 2" name="contact2">
                  <Input placeholder="Alternate number" maxLength={10} />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Email Id"
                  name="email"
                  rules={[{ type: "email" }]}
                >
                  <Input placeholder="email@company.com" />
                </Form.Item>
              </Col>

              <Col xs={24}>
                <Form.Item
                  label="Address"
                  name="address"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Full address" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Interested For"
                  name="interestedFor"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Product / service interested in" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Order Value (₹)" name="orderValue">
                  <Input type="number" placeholder="Expected order value" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Follow Date"
                  name="followDate"
                  rules={[{ required: true }]}
                >
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>

              {/* Handled By — replaces old "Staff", top-level owner of this lead */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Handled By"
                  name="handledBy"
                  rules={[
                    {
                      required: true,
                      message: "Select who is handling this lead",
                    },
                  ]}
                  extra="The senior person responsible for closing this enquiry"
                >
                  <Select placeholder="Select responsible person">
                    {HANDLED_BY.map((h) => (
                      <Option key={h} value={h}>
                        {h}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* Technician — the field-level person who will follow up */}
              <Col xs={24} md={12}>
                <Form.Item
                  label="Technician"
                  name="technician"
                  extra="Field technician assigned for visits or demos"
                >
                  <Select placeholder="Assign technician">
                    {TECHNICIANS.map((t) => (
                      <Option key={t} value={t}>
                        {t}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item
                  label="Color Code"
                  name="colorCode"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Lead temperature">
                    {COLOR_OPTIONS.map((c) => (
                      <Option key={c.value} value={c.value}>
                        <Badge color={c.color} text={c.label} />
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Reference" name="reference">
                  <Input placeholder="How did they find us?" />
                </Form.Item>
              </Col>

              <Col xs={24} md={12}>
                <Form.Item label="Response" name="response">
                  <Input placeholder="Customer response" />
                </Form.Item>
              </Col>

              <Col xs={24}>
                <Form.Item label="Comment" name="description">
                  <TextArea
                    rows={3}
                    placeholder="Additional notes..."
                    maxLength={300}
                    showCount
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
