/* ─────────────────────────────────────────────────────────────
   Expense.jsx  — src/views/manager/Expense.jsx
   Added: receipt image upload (multi-image), preview drawer,
          image thumbnails in table, per-row image viewer
───────────────────────────────────────────────────────────── */
import React, { useState, useRef } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table, Button, Modal, Form, Input, InputNumber, Select,
  DatePicker, Card, Typography, Flex, Tag, message, Row, Col,
  Upload, Image, Drawer, Badge, Tooltip, Divider, Space,
} from "antd";
import {
  PlusOutlined, UploadOutlined, EyeOutlined, DeleteOutlined,
  PaperClipOutlined, FileImageOutlined, CheckCircleOutlined,
  CloseCircleOutlined, InboxOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;
const { Text, Title } = Typography;
const { Dragger } = Upload;

const BRAND = "#701a40";

const CATEGORIES = [
  "Fuel", "Food", "Accommodation", "Tools",
  "Stationery", "Client Entertainment", "Other",
];

/* Seed with placeholder image URLs so the table demo looks complete */
const MOCK = [
  {
    id: 1, date: "2026-03-14", submittedBy: "Arjun Sharma",
    category: "Fuel", description: "Client visit — TCS",
    amount: 450, status: "Approved",
    images: [
      { uid: "1a", name: "fuel_receipt_1.jpg", url: "https://placehold.co/600x400/f5f5f5/888?text=Receipt+1" },
    ],
  },
  {
    id: 2, date: "2026-03-15", submittedBy: "Vijay Patil",
    category: "Food", description: "Team lunch",
    amount: 1200, status: "Pending",
    images: [
      { uid: "2a", name: "bill_front.jpg",  url: "https://placehold.co/600x400/f5f5f5/888?text=Bill+Front" },
      { uid: "2b", name: "bill_back.jpg",   url: "https://placehold.co/600x400/f5f5f5/888?text=Bill+Back" },
    ],
  },
  {
    id: 3, date: "2026-03-16", submittedBy: "Ravi Mehta",
    category: "Fuel", description: "Wipro site visit",
    amount: 680, status: "Pending",
    images: [],
  },
];

/* ─────────────────────────────────────────────────────────────
   RECEIPT UPLOADER  (used inside the Add Expense form)
───────────────────────────────────────────────────────────── */
function ReceiptUploader({ fileList, onChange }) {
  const handleChange = ({ fileList: newList }) => {
    /* Generate preview URL for each local file */
    const enriched = newList.map((f) => {
      if (f.originFileObj && !f.url) {
        f.url = URL.createObjectURL(f.originFileObj);
      }
      return f;
    });
    onChange(enriched);
  };

  const beforeUpload = (file) => {
    const isImage = file.type.startsWith("image/");
    const isUnder5M = file.size / 1024 / 1024 < 5;
    if (!isImage) { message.error("Only image files are allowed."); return Upload.LIST_IGNORE; }
    if (!isUnder5M) { message.error("Image must be under 5 MB."); return Upload.LIST_IGNORE; }
    return false; // prevent auto-upload; we handle locally
  };

  return (
    <div>
      <Dragger
        fileList={fileList}
        onChange={handleChange}
        beforeUpload={beforeUpload}
        multiple
        listType="picture"
        accept="image/*"
        showUploadList={false}
        style={{
          borderRadius: 12,
          border: `1.5px dashed ${BRAND}55`,
          background: `${BRAND}06`,
          padding: "4px 0",
        }}
      >
        <Flex vertical align="center" gap={6} style={{ padding: "16px 0" }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: `${BRAND}15`, display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>
            <FileImageOutlined style={{ fontSize: 24, color: BRAND }} />
          </div>
          <Text strong style={{ fontSize: 13, color: BRAND }}>
            Click or drag receipt images here
          </Text>
          <Text type="secondary" style={{ fontSize: 11 }}>
            JPG, PNG, WEBP · Max 5 MB each · Multiple files allowed
          </Text>
        </Flex>
      </Dragger>

      {/* Thumbnail strip */}
      {fileList.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <Text style={{ fontSize: 11, color: "#6b7280", display: "block", marginBottom: 8 }}>
            {fileList.length} image{fileList.length > 1 ? "s" : ""} attached
          </Text>
          <Flex gap={8} wrap="wrap">
            {fileList.map((f, i) => (
              <div key={f.uid} style={{ position: "relative", display: "inline-block" }}>
                <Image
                  src={f.url || f.thumbUrl}
                  width={72} height={72}
                  style={{ borderRadius: 10, objectFit: "cover", border: "1px solid #e5e7eb", display: "block" }}
                  preview={{ mask: <EyeOutlined style={{ fontSize: 16, color: "#fff" }} /> }}
                />
                <button
                  onClick={(e) => { e.stopPropagation(); onChange(fileList.filter((_, j) => j !== i)); }}
                  style={{
                    position: "absolute", top: -6, right: -6,
                    width: 20, height: 20, borderRadius: "50%",
                    background: "#ef4444", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    padding: 0,
                  }}
                >
                  <CloseCircleOutlined style={{ fontSize: 12, color: "#fff" }} />
                </button>
              </div>
            ))}
          </Flex>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   RECEIPT PREVIEW DRAWER  (opened from table row)
───────────────────────────────────────────────────────────── */
function ReceiptDrawer({ record, open, onClose }) {
  if (!record) return null;
  const imgs = record.images || [];

  return (
    <Drawer
      title={
        <Flex align="center" gap={10}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: BRAND, display: "flex", alignItems: "center",
            justifyContent: "center", color: "#fff", fontSize: 16,
          }}>
            <PaperClipOutlined />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1f2937" }}>
              Receipt Images
            </div>
            <div style={{ fontSize: 11, color: "#6b7280", fontWeight: 400 }}>
              {record.submittedBy} · {dayjs(record.date).format("DD MMM YYYY")}
            </div>
          </div>
        </Flex>
      }
      open={open}
      onClose={onClose}
      width={420}
      bodyStyle={{ padding: "20px 24px" }}
    >
      {/* Expense summary */}
      <Card
        bordered={false}
        style={{ background: `${BRAND}0d`, borderRadius: 12, marginBottom: 20 }}
        bodyStyle={{ padding: "14px 16px" }}
      >
        <Flex justify="space-between" align="center">
          <div>
            <Text type="secondary" style={{ fontSize: 11 }}>Category</Text>
            <div><Tag style={{ marginTop: 2 }}>{record.category}</Tag></div>
          </div>
          <div style={{ textAlign: "right" }}>
            <Text type="secondary" style={{ fontSize: 11 }}>Amount</Text>
            <div style={{ fontSize: 20, fontWeight: 800, color: BRAND }}>
              ₹{record.amount.toLocaleString("en-IN")}
            </div>
          </div>
        </Flex>
        <Divider style={{ margin: "10px 0" }} />
        <Text style={{ fontSize: 12, color: "#374151" }}>{record.description}</Text>
      </Card>

      {/* Images */}
      {imgs.length === 0 ? (
        <Flex vertical align="center" style={{ padding: "40px 0", color: "#9ca3af" }}>
          <FileImageOutlined style={{ fontSize: 40, marginBottom: 10 }} />
          <Text type="secondary">No receipt images attached</Text>
        </Flex>
      ) : (
        <>
          <Text strong style={{ fontSize: 13, display: "block", marginBottom: 12 }}>
            {imgs.length} Receipt Image{imgs.length > 1 ? "s" : ""}
          </Text>
          <Image.PreviewGroup>
            <Flex vertical gap={12}>
              {imgs.map((img, i) => (
                <div key={img.uid || i} style={{
                  borderRadius: 12, overflow: "hidden",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                }}>
                  <Image
                    src={img.url}
                    alt={img.name}
                    style={{ width: "100%", display: "block", maxHeight: 260, objectFit: "cover" }}
                    preview={{
                      mask: (
                        <Flex align="center" gap={6} style={{ fontSize: 13 }}>
                          <EyeOutlined /> View Full
                        </Flex>
                      ),
                    }}
                  />
                  <div style={{ padding: "8px 12px", background: "#fafafa", borderTop: "1px solid #f3f4f6" }}>
                    <Text style={{ fontSize: 11, color: "#6b7280" }}>
                      {img.name || `Image ${i + 1}`}
                    </Text>
                  </div>
                </div>
              ))}
            </Flex>
          </Image.PreviewGroup>
        </>
      )}
    </Drawer>
  );
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
export function Expense({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  const [data, setData]         = useState(MOCK);
  const [modal, setModal]       = useState(false);
  const [form]                  = Form.useForm();
  const [uploadedFiles, setUploadedFiles] = useState([]);   // files in the add-form
  const [previewRecord, setPreview]       = useState(null); // row being previewed

  const myData = resolvedRole === "technician"
    ? data.filter((r) => r.submittedBy === (user?.name || ""))
    : data;

  const approve = (id) => setData((p) => p.map((r) => r.id === id ? { ...r, status: "Approved" } : r));
  const reject  = (id) => setData((p) => p.map((r) => r.id === id ? { ...r, status: "Rejected" } : r));

  const handleClose = () => {
    setModal(false);
    form.resetFields();
    setUploadedFiles([]);
  };

  const onFinish = (values) => {
    const newRecord = {
      ...values,
      id: data.length + 1,
      date: values.date?.format("YYYY-MM-DD"),
      submittedBy: user?.name || "Technician",
      status: "Pending",
      images: uploadedFiles.map((f) => ({
        uid: f.uid,
        name: f.name,
        url: f.url || f.thumbUrl || "",
      })),
    };
    setData((p) => [...p, newRecord]);
    message.success("Expense submitted!");
    handleClose();
  };

  /* ── Columns ── */
  const cols = [
    { title:"#",           dataIndex:"id",          width:46 },
    { title:"Date",        dataIndex:"date",        width:95,  render:(d) => dayjs(d).format("DD/MM/YY") },
    ...(resolvedRole === "manager"
      ? [{ title:"Submitted By", dataIndex:"submittedBy", width:140 }]
      : []),
    { title:"Category",    dataIndex:"category",    width:130, render:(c) => <Tag>{c}</Tag> },
    { title:"Description", dataIndex:"description", ellipsis:true, width:200 },
    {
      title:"Amount (₹)", dataIndex:"amount", width:110, align:"right",
      render:(v) => <Text strong style={{ color:"#065f46" }}>₹{v.toLocaleString("en-IN")}</Text>,
    },
    {
      title:"Receipts", dataIndex:"images", width:100, align:"center",
      render:(imgs, record) => {
        const count = imgs?.length || 0;
        return (
          <Tooltip title={count ? `${count} image${count>1?"s":""} attached — click to view` : "No images attached"}>
            <Button
              size="small" type="text"
              onClick={() => setPreview(record)}
              icon={<FileImageOutlined style={{ color: count ? BRAND : "#9ca3af" }} />}
              style={{
                borderRadius: 8, fontSize: 12,
                color: count ? BRAND : "#9ca3af",
                background: count ? `${BRAND}0f` : "#f9fafb",
                border: `1px solid ${count ? `${BRAND}30` : "#e5e7eb"}`,
                display: "flex", alignItems: "center", gap: 4,
              }}
            >
              {count > 0 ? (
                <Badge
                  count={count} size="small"
                  style={{ background: BRAND, fontSize: 10 }}
                  offset={[2, -2]}
                >
                  <span style={{ width: 6 }} />
                </Badge>
              ) : "–"}
            </Button>
          </Tooltip>
        );
      },
    },
    {
      title:"Status", dataIndex:"status", width:100,
      render:(s) => (
        <Tag
          icon={s==="Approved" ? <CheckCircleOutlined /> : s==="Rejected" ? <CloseCircleOutlined /> : null}
          color={s==="Approved"?"green":s==="Rejected"?"red":"orange"}
        >
          {s}
        </Tag>
      ),
    },
    ...(resolvedRole === "manager" ? [{
      title:"Action", width:150,
      render:(_, r) => r.status === "Pending" ? (
        <Flex gap={6}>
          <Button size="small" type="primary"
            style={{ background:"#16a34a", borderColor:"#16a34a", borderRadius:7 }}
            onClick={() => approve(r.id)}
          >Approve</Button>
          <Button size="small" danger style={{ borderRadius:7 }} onClick={() => reject(r.id)}>Reject</Button>
        </Flex>
      ) : null,
    }] : []),
  ];

  return (
    <AppLayout>
      <PageShell
        title="Expense"
        subtitle="Submit and track expense claims"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#117a65"
      >
        <Card
          bordered={false}
          style={{ width:"100%", borderRadius:16, boxShadow:"0 4px 20px rgba(0,0,0,0.07)" }}
        >
          {/* Header */}
          <Flex justify="space-between" align="center" style={{ marginBottom:16 }}>
            <div>
              <Text strong style={{ fontSize:15 }}>Expense Claims</Text>
              <br />
              <Text type="secondary" style={{ fontSize:12 }}>
                {myData.filter(r=>r.status==="Pending").length} pending approval
              </Text>
            </div>
            <Button
              type="primary" icon={<PlusOutlined />}
              style={{ background:BRAND, borderColor:BRAND, borderRadius:9 }}
              onClick={() => setModal(true)}
            >
              Add Expense
            </Button>
          </Flex>

          <Table
            dataSource={myData}
            columns={cols}
            rowKey="id"
            size="small"
            scroll={{ x: resolvedRole==="manager" ? 1050 : 900 }}
            pagination={{ pageSize:10 }}
            rowClassName={(r) => r.status==="Pending" ? "row-pending" : ""}
          />
        </Card>

        {/* ── Add Expense Modal ── */}
        <Modal
          title={
            <Flex align="center" gap={10}>
              <div style={{
                width:34, height:34, borderRadius:9, background:BRAND,
                display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:16,
              }}>
                <PlusOutlined />
              </div>
              <div>
                <div style={{ fontSize:15, fontWeight:700 }}>Add Expense</div>
                <div style={{ fontSize:11, color:"#6b7280", fontWeight:400 }}>Fill in details and attach receipt images</div>
              </div>
            </Flex>
          }
          open={modal}
          onOk={() => form.submit()}
          onCancel={handleClose}
          okText="Submit Expense"
          okButtonProps={{ style:{ background:BRAND, borderColor:BRAND, borderRadius:9 } }}
          cancelButtonProps={{ style:{ borderRadius:9 } }}
          width={580}
          destroyOnClose
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            style={{ marginTop:16 }}
          >
            <Row gutter={16}>
              <Col xs={12}>
                <Form.Item label="Date" name="date" rules={[{ required:true, message:"Required" }]}>
                  <DatePicker style={{ width:"100%", borderRadius:9 }} format="DD/MM/YYYY" />
                </Form.Item>
              </Col>
              <Col xs={12}>
                <Form.Item label="Category" name="category" rules={[{ required:true, message:"Required" }]}>
                  <Select placeholder="Select category" style={{ borderRadius:9 }}>
                    {CATEGORIES.map(c => <Option key={c} value={c}>{c}</Option>)}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24}>
                <Form.Item label="Description" name="description" rules={[{ required:true, message:"Required" }]}>
                  <Input placeholder="What was this expense for?" style={{ borderRadius:9 }} />
                </Form.Item>
              </Col>
              <Col xs={12}>
                <Form.Item label="Amount (₹)" name="amount" rules={[{ required:true, message:"Required" }]}>
                  <InputNumber
                    min={1} style={{ width:"100%", borderRadius:9 }}
                    formatter={v => `₹ ${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    parser={v => v.replace(/₹\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Divider style={{ margin:"4px 0 16px" }}>
              <Text style={{ fontSize:12, color:"#9ca3af" }}>Receipt Images</Text>
            </Divider>

            <Form.Item name="images" style={{ marginBottom:0 }}>
              <ReceiptUploader
                fileList={uploadedFiles}
                onChange={setUploadedFiles}
              />
            </Form.Item>
          </Form>
        </Modal>

        {/* ── Receipt Preview Drawer ── */}
        <ReceiptDrawer
          record={previewRecord}
          open={!!previewRecord}
          onClose={() => setPreview(null)}
        />
      </PageShell>
    </AppLayout>
  );
}

export default Expense;