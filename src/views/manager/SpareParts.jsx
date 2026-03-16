import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Drawer,
  Form,
  Input,
  InputNumber,
  Select,
  Card,
  Typography,
  Flex,
  Row,
  Col,
  Tag,
  message,
  Divider,
  Space,
  Modal,
} from "antd";
import {
  PlusOutlined,
  MenuUnfoldOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { Text, Title } = Typography;
const BRAND = "#701a40";

const CATALOGUE = [
  {
    id: 1,
    name: "DDR4 8GB RAM",
    partNo: "RAM-DDR4-8G",
    category: "Memory",
    price: 2800,
    stock: 12,
  },
  {
    id: 2,
    name: "512GB SSD SATA",
    partNo: "SSD-512-SAT",
    category: "Storage",
    price: 4500,
    stock: 7,
  },
  {
    id: 3,
    name: "CPU Cooling Fan",
    partNo: "FAN-CPU-80MM",
    category: "Cooling",
    price: 650,
    stock: 20,
  },
  {
    id: 4,
    name: "ATX Power Supply 650W",
    partNo: "PSU-ATX-650",
    category: "Power",
    price: 3200,
    stock: 5,
  },
  {
    id: 5,
    name: "Cat6 Patch Cable 2m",
    partNo: "CAB-CAT6-2M",
    category: "Network",
    price: 120,
    stock: 50,
  },
  {
    id: 6,
    name: "HP Laptop Battery",
    partNo: "BAT-HP-14",
    category: "Battery",
    price: 2200,
    stock: 8,
  },
  {
    id: 7,
    name: "Thermal Paste 5g",
    partNo: "THP-5G",
    category: "Consumable",
    price: 180,
    stock: 30,
  },
  {
    id: 8,
    name: "24-port Network Switch",
    partNo: "SWT-24P",
    category: "Network",
    price: 8500,
    stock: 3,
  },
];

const MOCK_ISSUES = [
  { id: 1, month: "2026-03", partName: "DDR4 8GB RAM", totalQty: 3 },
  { id: 2, month: "2026-03", partName: "CPU Cooling Fan", totalQty: 5 },
  { id: 3, month: "2026-03", partName: "Thermal Paste 5g", totalQty: 8 },
  { id: 4, month: "2026-02", partName: "512GB SSD SATA", totalQty: 2 },
];

export default function SpareParts({ role = "manager" }) {
  const { user } = useAuth();
  const resolvedRole = user?.role || role;
  const cp = useCompanyPath();

  const [drawerOpen, setDrawer] = useState(false);
  const [catalogue, setCatalogue] = useState(CATALOGUE);
  const [issues, setIssues] = useState(MOCK_ISSUES);
  const [searchText, setSearch] = useState("");
  const [addPartModal, setAddPart] = useState(false);
  const [issueModal, setIssueModal] = useState(false);
  const [partForm] = Form.useForm();
  const [issueForm] = Form.useForm();

  const filteredCat = catalogue.filter(
    (p) =>
      p.name.toLowerCase().includes(searchText.toLowerCase()) ||
      p.partNo.toLowerCase().includes(searchText.toLowerCase()),
  );

  const thisMonthIssues = issues.filter(
    (i) => i.month === dayjs().format("YYYY-MM"),
  );

  const handleAddPart = (values) => {
    setCatalogue((p) => [...p, { ...values, id: p.length + 1 }]);
    message.success("Spare part added to catalogue!");
    setAddPart(false);
    partForm.resetFields();
  };

  const handleIssue = (values) => {
    const existing = issues.find(
      (i) =>
        i.partName === values.partName && i.month === dayjs().format("YYYY-MM"),
    );
    if (existing) {
      setIssues((p) =>
        p.map((i) =>
          i.id === existing.id
            ? { ...i, totalQty: i.totalQty + values.qty }
            : i,
        ),
      );
    } else {
      setIssues((p) => [
        ...p,
        {
          id: p.length + 1,
          month: dayjs().format("YYYY-MM"),
          partName: values.partName,
          totalQty: values.qty,
        },
      ]);
    }
    message.success("Spare part issued!");
    setIssueModal(false);
    issueForm.resetFields();
  };

  const catColumns = [
    { title: "Sr", dataIndex: "id", width: 50 },
    { title: "Part Name", dataIndex: "name", width: 200 },
    { title: "Part No", dataIndex: "partNo", width: 140 },
    {
      title: "Category",
      dataIndex: "category",
      width: 120,
      render: (c) => <Tag>{c}</Tag>,
    },
    {
      title: "Price",
      dataIndex: "price",
      width: 100,
      render: (v) => `₹${v.toLocaleString("en-IN")}`,
    },
    {
      title: "Stock",
      dataIndex: "stock",
      width: 80,
      align: "center",
      render: (s) => (
        <Tag color={s <= 5 ? "red" : s <= 10 ? "orange" : "green"}>{s}</Tag>
      ),
    },
  ];

  const issueColumns = [
    { title: "Sr", dataIndex: "id", width: 50 },
    { title: "Spare Part", dataIndex: "partName", width: 220 },
    { title: "Total Qty", dataIndex: "totalQty", width: 100, align: "center" },
  ];

  const backPath =
    resolvedRole === "manager" ? cp("/manager/home") : cp("/technician/home");

  return (
    <AppLayout>
      <PageShell
        title="Spare Parts"
        subtitle="Catalogue, issue tracking and search"
        backPath={backPath}
        accentColor="#7d6608"
      >
        <Card
          bordered={false}
          style={{
            width: "100%",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
          }}
        >
          {/* Toolbar */}
          <Flex
            justify="space-between"
            align="center"
            wrap="wrap"
            gap={12}
            style={{ marginBottom: 20 }}
          >
            <Title level={5} style={{ margin: 0 }}>
              Spare Parts Catalogue
            </Title>
            <Space>
              <Button
                icon={<MenuUnfoldOutlined />}
                onClick={() => setDrawer(true)}
              >
                This Month's Issue Report
              </Button>
              <Button
                icon={<PlusOutlined />}
                onClick={() => setIssueModal(true)}
                style={{ borderColor: BRAND, color: BRAND }}
              >
                Issue Part
              </Button>
              {resolvedRole === "manager" && (
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  style={{ background: BRAND, borderColor: BRAND }}
                  onClick={() => setAddPart(true)}
                >
                  Add to Catalogue
                </Button>
              )}
            </Space>
          </Flex>

          {/* Search */}
          <Input
            prefix={<SearchOutlined style={{ color: "#aaa" }} />}
            placeholder="Search by part name or part number…"
            value={searchText}
            onChange={(e) => setSearch(e.target.value)}
            size="large"
            style={{ marginBottom: 16, maxWidth: 400, borderRadius: 10 }}
            allowClear
          />

          {filteredCat.length === 0 ? (
            <Flex vertical align="center" style={{ padding: "40px 0" }}>
              <Text type="secondary" style={{ fontSize: 15 }}>
                Spare Part Search Completed. No records found.
              </Text>
            </Flex>
          ) : (
            <Table
              dataSource={filteredCat}
              columns={catColumns}
              rowKey="id"
              size="small"
              pagination={{ pageSize: 10 }}
            />
          )}
        </Card>

        {/* Issue Report Drawer */}
        <Drawer
          title={`Spare Part Issue Report — ${dayjs().format("MMMM YYYY")}`}
          open={drawerOpen}
          onClose={() => setDrawer(false)}
          width={420}
        >
          <Table
            dataSource={thisMonthIssues}
            columns={issueColumns}
            rowKey="id"
            size="small"
            pagination={false}
            locale={{ emptyText: "No parts issued this month." }}
          />
          {thisMonthIssues.length > 0 && (
            <Card size="small" style={{ marginTop: 16, background: "#fafafa" }}>
              <Flex justify="space-between">
                <Text strong>Total Parts Issued</Text>
                <Text strong>
                  {thisMonthIssues.reduce((s, i) => s + i.totalQty, 0)}
                </Text>
              </Flex>
            </Card>
          )}
        </Drawer>

        {/* Issue Part Modal */}
        <Modal
          title="Issue Spare Part"
          open={issueModal}
          onOk={() => issueForm.submit()}
          onCancel={() => {
            setIssueModal(false);
            issueForm.resetFields();
          }}
          okText="Issue"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          destroyOnClose
        >
          <Form
            form={issueForm}
            layout="vertical"
            onFinish={handleIssue}
            style={{ marginTop: 12 }}
          >
            <Form.Item
              label="Spare Part Name"
              name="partName"
              rules={[{ required: true }]}
            >
              <Select showSearch placeholder="Select part">
                {catalogue.map((p) => (
                  <Option key={p.id} value={p.name}>
                    {p.name} ({p.partNo})
                  </Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item label="Quantity" name="qty" rules={[{ required: true }]}>
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Form>
        </Modal>

        {/* Add to Catalogue Modal */}
        {resolvedRole === "manager" && (
          <Modal
            title="Add Spare Part to Catalogue"
            open={addPartModal}
            onOk={() => partForm.submit()}
            onCancel={() => {
              setAddPart(false);
              partForm.resetFields();
            }}
            okText="Add"
            okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
            destroyOnClose
          >
            <Form
              form={partForm}
              layout="vertical"
              onFinish={handleAddPart}
              style={{ marginTop: 12 }}
            >
              <Form.Item
                label="Part Name"
                name="name"
                rules={[{ required: true }]}
              >
                <Input placeholder="e.g. DDR4 16GB RAM" />
              </Form.Item>
              <Form.Item
                label="Part Number"
                name="partNo"
                rules={[{ required: true }]}
              >
                <Input placeholder="e.g. RAM-DDR4-16G" />
              </Form.Item>
              <Form.Item
                label="Category"
                name="category"
                rules={[{ required: true }]}
              >
                <Select placeholder="Select category">
                  {[
                    "Memory",
                    "Storage",
                    "Cooling",
                    "Power",
                    "Network",
                    "Battery",
                    "Consumable",
                    "Other",
                  ].map((c) => (
                    <Option key={c} value={c}>
                      {c}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
              <Row gutter={16}>
                <Col xs={12}>
                  <Form.Item
                    label="Price (₹)"
                    name="price"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={0} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
                <Col xs={12}>
                  <Form.Item
                    label="Stock Qty"
                    name="stock"
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={0} style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Modal>
        )}
      </PageShell>
    </AppLayout>
  );
}
