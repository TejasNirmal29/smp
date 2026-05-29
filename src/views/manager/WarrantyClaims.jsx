import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Card,
  Space,
  Typography,
  message,
  Tag,
  Row,
  Col,
  Select,
  DatePicker,
  Badge,
} from "antd";
import {
  PlusOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { useCompanyPath } from "@views/AuthContext.jsx";
import {
  getWarrantyClaims,
  setWarrantyClaims,
  getVendors,
  getCategories,
  getWarrantyItems,
  setWarrantyItems,
} from "@utils/appState";

const { Title } = Typography;
const { Option } = Select;
const BRAND = "#701a40";
const ACCENT = "#16a085";

export default function WarrantyClaims() {
  const cp = useCompanyPath();
  const [claims, setClaimState] = useState(getWarrantyClaims());
  const [items, setItems] = useState(getWarrantyItems());
  const [modalOpen, setModalOpen] = useState(false);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form] = Form.useForm();
  const [claimForm] = Form.useForm();
  const vendors = getVendors();
  const categories = getCategories();

  const handleAdd = (values) => {
    const nextItem = {
      id: Date.now(),
      serialNumber: values.serialNumber,
      product: values.product,
      customer: values.customer,
      vendor: values.vendor,
      purchaseDate: values.purchaseDate?.format("YYYY-MM-DD"),
      expiryDate: values.expiryDate?.format("YYYY-MM-DD"),
      claimable: values.claimable === "Yes",
      status: values.status,
    };
    const next = [nextItem, ...items];
    setItems(next);
    setWarrantyItems(next);
    message.success("Warranty item added.");
    setModalOpen(false);
    form.resetFields();
  };

  const handleClaim = (values) => {
    const serialItem = items.find(
      (item) => item.serialNumber === values.serialNumber,
    );
    const next = [
      {
        id: Date.now(),
        ticketNo: values.ticketNo,
        serialNumber: values.serialNumber,
        customer: values.customer,
        vendor: values.vendor,
        product: values.product || serialItem?.product,
        warrantyType: values.warrantyType,
        status: values.status,
        filedOn: values.filedOn?.format("YYYY-MM-DD"),
        expiry: values.expiry?.format("YYYY-MM-DD"),
      },
      ...claims,
    ];
    setClaimState(next);
    setWarrantyClaims(next);
    message.success("Warranty claim added.");
    setClaimModalOpen(false);
    claimForm.resetFields();
    setSelectedItem(null);
  };

  const openClaimForItem = (item) => {
    setSelectedItem(item);
    claimForm.setFieldsValue({
      serialNumber: item.serialNumber,
      customer: item.customer,
      vendor: item.vendor,
      product: item.product,
      status: item.claimable ? "Open" : "In Review",
      warrantyType: "Replacement",
      ticketNo: `TKT-${item.serialNumber.replace(/[^0-9]/g, "").slice(-4) || Date.now().toString().slice(-4)}`,
    });
    setClaimModalOpen(true);
  };

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      width: 70,
      render: (_, __, index) => index + 1,
    },
    { title: "Serial Number", dataIndex: "serialNumber", width: 170 },
    { title: "Product", dataIndex: "product", width: 140 },
    {
      title: "Customer",
      dataIndex: "customer",
      render: (v) => <strong>{v}</strong>,
    },
    { title: "Vendor", dataIndex: "vendor", width: 180 },
    {
      title: "Claimable",
      dataIndex: "claimable",
      width: 110,
      render: (value) => (
        <Badge
          status={value ? "success" : "error"}
          text={value ? "Yes" : "No"}
        />
      ),
    },
    {
      title: "Warranty",
      width: 130,
      render: (_, row) => (
        <Tag color={row.status === "Expired" ? "red" : "green"}>
          {row.status}
        </Tag>
      ),
    },
    {
      title: "Expires",
      dataIndex: "expiryDate",
      width: 120,
      render: (value) =>
        value ? new Date(value).toLocaleDateString("en-GB") : "-",
    },
    {
      title: "Action",
      width: 120,
      render: (_, row) => (
        <Button
          size="small"
          icon={<SearchOutlined />}
          onClick={() => openClaimForItem(row)}
          disabled={!row.claimable}
        >
          Claim
        </Button>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Warranty Items"
        subtitle="Track serial-number items and raise claims from tickets"
        backPath={cp("/manager/home")}
        accentColor={ACCENT}
      >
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
              {items.length} Item{items.length !== 1 ? "s" : ""}
            </Title>
          </Space>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setModalOpen(true)}
            style={{
              background: BRAND,
              borderColor: BRAND,
              borderRadius: 8,
              fontWeight: 600,
              height: 38,
            }}
          >
            Add Warranty Item
          </Button>
        </Space>

        <Card
          bordered={false}
          style={{ borderRadius: 16, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
        >
          <Table
            dataSource={items}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            scroll={{ x: 1400 }}
          />
        </Card>

        <Modal
          title="Add Warranty Item"
          open={modalOpen}
          onOk={() => form.submit()}
          onCancel={() => {
            setModalOpen(false);
            form.resetFields();
          }}
          okText="Save"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          width={760}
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
                  label="Serial Number"
                  name="serialNumber"
                  rules={[{ required: true, message: "Enter serial number" }]}
                >
                  <Input placeholder="SRL-LAP-1001" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Customer"
                  name="customer"
                  rules={[{ required: true, message: "Enter customer name" }]}
                >
                  <Input placeholder="Customer name" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Product"
                  name="product"
                  rules={[{ required: true }]}
                  initialValue={categories[0]?.value || "Laptop"}
                >
                  <Select>
                    {categories.map((category) => (
                      <Option key={category.value} value={category.value}>
                        {category.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Vendor"
                  name="vendor"
                  rules={[{ required: true, message: "Choose vendor" }]}
                >
                  <Select placeholder="Select vendor">
                    {vendors.map((vendor) => (
                      <Option key={vendor.id} value={vendor.name}>
                        {vendor.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Purchase Date"
                  name="purchaseDate"
                  rules={[{ required: true, message: "Choose purchase date" }]}
                >
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Expiry Date"
                  name="expiryDate"
                  rules={[{ required: true, message: "Choose expiry date" }]}
                >
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Claimable"
                  name="claimable"
                  initialValue="Yes"
                  rules={[{ required: true }]}
                >
                  <Select>
                    <Option value="Yes">Yes</Option>
                    <Option value="No">No</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Status"
                  name="status"
                  initialValue="Active"
                  rules={[{ required: true }]}
                >
                  <Select>
                    <Option value="Active">Active</Option>
                    <Option value="Expired">Expired</Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Modal>

        <Modal
          title={`Claim Warranty${selectedItem ? ` - ${selectedItem.serialNumber}` : ""}`}
          open={claimModalOpen}
          onOk={() => claimForm.submit()}
          onCancel={() => {
            setClaimModalOpen(false);
            claimForm.resetFields();
            setSelectedItem(null);
          }}
          okText="Raise Claim"
          okButtonProps={{ style: { background: BRAND, borderColor: BRAND } }}
          width={760}
          destroyOnClose
        >
          <Form
            form={claimForm}
            layout="vertical"
            onFinish={handleClaim}
            style={{ marginTop: 12 }}
          >
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Serial Number"
                  name="serialNumber"
                  rules={[{ required: true, message: "Enter serial number" }]}
                >
                  <Input placeholder="Serial number" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Ticket No"
                  name="ticketNo"
                  rules={[{ required: true, message: "Enter ticket number" }]}
                >
                  <Input placeholder="TKT-1001" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Customer"
                  name="customer"
                  rules={[{ required: true, message: "Enter customer" }]}
                >
                  <Input placeholder="Customer name" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Vendor"
                  name="vendor"
                  rules={[{ required: true, message: "Select vendor" }]}
                >
                  <Select placeholder="Select vendor">
                    {vendors.map((vendor) => (
                      <Option key={vendor.id} value={vendor.name}>
                        {vendor.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Product"
                  name="product"
                  rules={[{ required: true }]}
                >
                  <Select placeholder="Select product">
                    {categories.map((category) => (
                      <Option key={category.value} value={category.value}>
                        {category.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Warranty Type"
                  name="warrantyType"
                  initialValue="Replacement"
                  rules={[{ required: true }]}
                >
                  <Select>
                    <Option value="On-site">On-site</Option>
                    <Option value="Replacement">Replacement</Option>
                    <Option value="Carry-in">Carry-in</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Filed On"
                  name="filedOn"
                  rules={[{ required: true, message: "Choose filed date" }]}
                >
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="Expiry" name="expiry">
                  <DatePicker style={{ width: "100%" }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}
