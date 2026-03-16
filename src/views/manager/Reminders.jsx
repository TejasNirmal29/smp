import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table, Button, Modal, Form, Input, Select, DatePicker,
  Tag, Space, Row, Col, Card, Typography, Flex, message, Tabs, Badge,
} from "antd";
import { PlusOutlined, BellOutlined, ShoppingOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { Text } = Typography;
const BRAND = "#701a40";

const STATUS_COLOR   = { Ongoing:"blue",  Expired:"red",    Upcoming:"green" };
const SALES_COLOR    = { Hot:"red",       Warm:"orange",    Cold:"blue",      Closed:"green" };
const FOLLOW_STATUS  = { Overdue:"red",   Today:"orange",   Upcoming:"green", Done:"default" };

/* ── Service Reminders mock ─────────────────────────────── */
const SERVICE_MOCK = [
  { id:1, cardNo:"CRD-001", customer:"Tata Consultancy Services", contact:"9876543210", address:"Nariman Point, Mumbai",      area:"Mumbai South", product:"Server",  description:"Annual AMC renewal",        category:"AMC",        nextDue:"2026-03-20", serviceCount:3, status:"Upcoming" },
  { id:2, cardNo:"CRD-002", customer:"Infosys Limited",           contact:"9123456789", address:"Electronic City, Bangalore", area:"Bangalore",    product:"Firewall",description:"Quarterly health check",    category:"Preventive", nextDue:"2026-03-10", serviceCount:5, status:"Expired"  },
  { id:3, cardNo:"CRD-003", customer:"Wipro Technologies",        contact:"9988776655", address:"Gachibowli, Hyderabad",      area:"Hyderabad",    product:"Storage", description:"Storage expansion service", category:"Upgrade",    nextDue:"2026-04-01", serviceCount:1, status:"Upcoming" },
  { id:4, cardNo:"CRD-004", customer:"HCL Technologies",          contact:"9765432109", address:"Sector 126, Noida",          area:"Noida",        product:"Laptop",  description:"Warranty service due",      category:"Warranty",   nextDue:"2026-03-16", serviceCount:2, status:"Ongoing"  },
];

/* ── Sales Reminders mock ───────────────────────────────── */
const SALES_MOCK = [
  { id:1, company:"Reliance Jio",   person:"Sunil Mehta",  contact:"9800000001", interestedFor:"Server Setup",   orderValue:450000, colorCode:"Hot",  followDate:"2026-03-16", nextFollow:"2026-03-20", staff:"Arjun Sharma", response:"Interested",  followStatus:"Today"    },
  { id:2, company:"Bajaj Finance",  person:"Priya Shah",   contact:"9700000001", interestedFor:"Laptop Batch",   orderValue:320000, colorCode:"Warm", followDate:"2026-03-14", nextFollow:"2026-03-22", staff:"Vijay Patil",  response:"Call back",   followStatus:"Upcoming" },
  { id:3, company:"HDFC Bank",      person:"Rohit Gupta",  contact:"9600000001", interestedFor:"Firewall",        orderValue:180000, colorCode:"Hot",  followDate:"2026-03-12", nextFollow:"2026-03-17", staff:"Manager",      response:"Demo needed", followStatus:"Overdue"  },
  { id:4, company:"Axis Bank",      person:"Neha Kapoor",  contact:"9500000001", interestedFor:"Storage Array",  orderValue:520000, colorCode:"Cold", followDate:"2026-03-10", nextFollow:"2026-03-28", staff:"Ravi Mehta",   response:"No response", followStatus:"Upcoming" },
  { id:5, company:"Maruti Suzuki",  person:"Rajiv Sharma", contact:"9400000001", interestedFor:"Desktop Batch",  orderValue:280000, colorCode:"Closed",followDate:"2026-03-08",nextFollow:"—",          staff:"Arjun Sharma", response:"Order placed",followStatus:"Done"     },
];

const TECHNICIANS = ["Arjun Sharma","Vijay Patil","Ravi Mehta","Suresh Kumar","Manager"];

/* ─────────────────────────────────────────────────────────
   SERVICE REMINDERS TAB
───────────────────────────────────────────────────────── */
function ServiceTab({ resolvedRole }) {
  const [data, setData]         = useState(SERVICE_MOCK);
  const [modalOpen, setModal]   = useState(false);
  const [statusFilter, setStatus] = useState("All");
  const [dateFilter, setDate]   = useState([null, null]);
  const [form] = Form.useForm();

  const filtered = data.filter((r) => {
    if (statusFilter !== "All" && r.status !== statusFilter) return false;
    if (dateFilter[0] && dateFilter[1]) {
      const due = dayjs(r.nextDue);
      if (due.isBefore(dateFilter[0]) || due.isAfter(dateFilter[1])) return false;
    }
    return true;
  });

  const handleAdd = (values) => {
    setData((p) => [...p, {
      ...values,
      id: p.length + 1,
      nextDue: values.nextDue?.format("YYYY-MM-DD"),
      serviceCount: 0,
      status: "Upcoming",
    }]);
    message.success("Service reminder added!");
    setModal(false);
    form.resetFields();
  };

  const columns = [
    { title:"Sr",          dataIndex:"id",           width:50  },
    { title:"Card No",     dataIndex:"cardNo",        width:100 },
    { title:"Customer",    dataIndex:"customer",      width:190 },
    { title:"Contact",     dataIndex:"contact",       width:120 },
    { title:"Address",     dataIndex:"address",       width:190 },
    { title:"Main Area",   dataIndex:"area",          width:120 },
    { title:"Product",     dataIndex:"product",       width:110 },
    { title:"Description", dataIndex:"description",   width:170 },
    { title:"Category",    dataIndex:"category",      width:110 },
    { title:"Next Due",    dataIndex:"nextDue",       width:105, render:(d)=>dayjs(d).format("DD/MM/YYYY") },
    { title:"Ser. Cnt",    dataIndex:"serviceCount",  width:80, align:"center" },
    { title:"Status",      dataIndex:"status",        width:100, render:(s)=><Tag color={STATUS_COLOR[s]}>{s}</Tag> },
  ];

  return (
    <>
      <Flex justify="space-between" align="center" wrap="wrap" gap={12} style={{marginBottom:16}}>
        <Space wrap>
          <Text style={{fontWeight:600,color:"#555"}}>Filter:</Text>
          {["All","Ongoing","Expired","Upcoming"].map((s)=>(
            <Button key={s} size="small"
              type={statusFilter===s?"primary":"default"}
              onClick={()=>setStatus(s)}
              style={statusFilter===s?{background:BRAND,borderColor:BRAND}:{}}>
              {s}
            </Button>
          ))}
          <DatePicker.RangePicker size="small"
            onChange={(dates)=>setDate(dates||[null,null])}
            format="DD/MM/YYYY"/>
        </Space>
        {resolvedRole==="manager" && (
          <Button type="primary" icon={<PlusOutlined/>}
            style={{background:BRAND,borderColor:BRAND}}
            onClick={()=>setModal(true)}>
            Add Reminder
          </Button>
        )}
      </Flex>

      <Table dataSource={filtered} columns={columns} rowKey="id"
        size="small" scroll={{x:1300}}
        pagination={{pageSize:10,showSizeChanger:true}}/>

      <Modal title="Add Service Reminder" open={modalOpen}
        onOk={()=>form.submit()}
        onCancel={()=>{setModal(false);form.resetFields();}}
        okText="Add"
        okButtonProps={{style:{background:BRAND,borderColor:BRAND}}}
        width={640} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleAdd} style={{marginTop:12}}>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Card No" name="cardNo" rules={[{required:true}]}>
                <Input placeholder="CRD-005"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Customer Name" name="customer" rules={[{required:true}]}>
                <Input placeholder="Company name"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Contact" name="contact" rules={[{required:true}]}>
                <Input placeholder="10-digit number" maxLength={10}/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Main Area" name="area" rules={[{required:true}]}>
                <Input placeholder="City / Area"/>
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label="Address" name="address" rules={[{required:true}]}>
                <Input placeholder="Full address"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Product" name="product" rules={[{required:true}]}>
                <Select placeholder="Select product">
                  {["Laptop","Desktop","Workstation","Switches","Server","Firewall","Storage","Other"].map(p=>(
                    <Option key={p} value={p}>{p}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Category" name="category" rules={[{required:true}]}>
                <Select placeholder="Select category">
                  {["AMC","Preventive","Warranty","Upgrade","Other"].map(c=>(
                    <Option key={c} value={c}>{c}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label="Description" name="description" rules={[{required:true}]}>
                <Input placeholder="Short description"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Next Due Date" name="nextDue" rules={[{required:true}]}>
                <DatePicker style={{width:"100%"}} format="DD/MM/YYYY"/>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   SALES REMINDERS TAB
───────────────────────────────────────────────────────── */
function SalesTab({ resolvedRole }) {
  const [data, setData]           = useState(SALES_MOCK);
  const [modalOpen, setModal]     = useState(false);
  const [colorFilter, setColor]   = useState("All");
  const [followFilter, setFollow] = useState("All");
  const [dateFilter, setDate]     = useState([null, null]);
  const [form] = Form.useForm();

  const filtered = data.filter((r) => {
    if (colorFilter  !== "All" && r.colorCode   !== colorFilter)  return false;
    if (followFilter !== "All" && r.followStatus !== followFilter) return false;
    if (dateFilter[0] && dateFilter[1]) {
      const fd = dayjs(r.followDate);
      if (fd.isBefore(dateFilter[0]) || fd.isAfter(dateFilter[1])) return false;
    }
    return true;
  });

  const handleAdd = (values) => {
    setData((p) => [...p, {
      ...values,
      id: p.length + 1,
      followDate:  values.followDate?.format("YYYY-MM-DD"),
      nextFollow:  values.nextFollow?.format("YYYY-MM-DD") || "—",
      followStatus:"Upcoming",
    }]);
    message.success("Sales reminder added!");
    setModal(false);
    form.resetFields();
  };

  const columns = [
    { title:"Sr",           dataIndex:"id",           width:50 },
    {
      title:"Color",        dataIndex:"colorCode",    width:90,
      render:(c)=><Tag color={SALES_COLOR[c]}>{c}</Tag>,
    },
    { title:"Company",      dataIndex:"company",      width:160 },
    { title:"Person",       dataIndex:"person",       width:130 },
    { title:"Contact",      dataIndex:"contact",      width:115 },
    { title:"Interested In",dataIndex:"interestedFor",width:150 },
    {
      title:"Order Value",  dataIndex:"orderValue",   width:120,
      render:(v)=>`₹${Number(v).toLocaleString("en-IN")}`,
    },
    { title:"Follow Date",  dataIndex:"followDate",   width:105,
      render:(d)=>d==="—"?d:dayjs(d).format("DD/MM/YY") },
    { title:"Next Follow",  dataIndex:"nextFollow",   width:105,
      render:(d)=>d==="—"?<Tag>Closed</Tag>:dayjs(d).format("DD/MM/YY") },
    { title:"Staff",        dataIndex:"staff",        width:130 },
    { title:"Response",     dataIndex:"response",     width:130 },
    {
      title:"Follow Status",dataIndex:"followStatus", width:120,
      render:(s)=><Tag color={FOLLOW_STATUS[s]}>{s}</Tag>,
    },
  ];

  return (
    <>
      <Flex justify="space-between" align="center" wrap="wrap" gap={12} style={{marginBottom:16}}>
        <Space wrap>
          <Text style={{fontWeight:600,color:"#555"}}>Color:</Text>
          {["All","Hot","Warm","Cold","Closed"].map(c=>(
            <Button key={c} size="small"
              type={colorFilter===c?"primary":"default"}
              onClick={()=>setColor(c)}
              style={colorFilter===c?{background:BRAND,borderColor:BRAND}:{}}>
              {c}
            </Button>
          ))}
          <Text style={{fontWeight:600,color:"#555",marginLeft:8}}>Follow:</Text>
          {["All","Today","Overdue","Upcoming","Done"].map(f=>(
            <Button key={f} size="small"
              type={followFilter===f?"primary":"default"}
              onClick={()=>setFollow(f)}
              style={followFilter===f?{background:BRAND,borderColor:BRAND}:{}}>
              {f}
            </Button>
          ))}
          <DatePicker.RangePicker size="small"
            onChange={(dates)=>setDate(dates||[null,null])}
            format="DD/MM/YYYY"/>
        </Space>
        <Button type="primary" icon={<PlusOutlined/>}
          style={{background:BRAND,borderColor:BRAND}}
          onClick={()=>setModal(true)}>
          Add Sales Reminder
        </Button>
      </Flex>

      <Table dataSource={filtered} columns={columns} rowKey="id"
        size="small" scroll={{x:1400}}
        pagination={{pageSize:10,showSizeChanger:true}}
        rowClassName={(r)=>r.followStatus==="Overdue"?"ant-table-row-overdue":""}/>

      <Modal title="Add Sales Reminder" open={modalOpen}
        onOk={()=>form.submit()}
        onCancel={()=>{setModal(false);form.resetFields();}}
        okText="Add"
        okButtonProps={{style:{background:BRAND,borderColor:BRAND}}}
        width={680} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleAdd} style={{marginTop:12}}>
          <Row gutter={16}>
            <Col xs={24} md={12}>
              <Form.Item label="Company Name" name="company" rules={[{required:true}]}>
                <Input placeholder="Company name"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Person Name" name="person" rules={[{required:true}]}>
                <Input placeholder="Contact person"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Contact" name="contact" rules={[{required:true}]}>
                <Input placeholder="10-digit number" maxLength={10}/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Interested In" name="interestedFor" rules={[{required:true}]}>
                <Input placeholder="Product / service"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Order Value (₹)" name="orderValue">
                <Input type="number" placeholder="Expected value"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Color Code" name="colorCode" rules={[{required:true}]}>
                <Select placeholder="Lead temperature">
                  {["Hot","Warm","Cold","Closed"].map(c=>(
                    <Option key={c} value={c}>
                      <Tag color={SALES_COLOR[c]}>{c}</Tag>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Follow Date" name="followDate" rules={[{required:true}]}>
                <DatePicker style={{width:"100%"}} format="DD/MM/YYYY"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Next Follow Date" name="nextFollow">
                <DatePicker style={{width:"100%"}} format="DD/MM/YYYY"/>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Staff" name="staff" rules={[{required:true}]}>
                <Select placeholder="Assign staff">
                  {TECHNICIANS.map(t=><Option key={t} value={t}>{t}</Option>)}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Response" name="response">
                <Input placeholder="Customer response"/>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   Main export
───────────────────────────────────────────────────────── */
export default function Reminders({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  const backPath = resolvedRole==="manager"
    ? cp("/manager/home")
    : cp("/technician/home");

  /* Count badges */
  const expiredService = SERVICE_MOCK.filter(r=>r.status==="Expired").length;
  const overdueFollow  = SALES_MOCK.filter(r=>r.followStatus==="Overdue").length;
  const todayFollow    = SALES_MOCK.filter(r=>r.followStatus==="Today").length;

  const tabs = [
    {
      key:"service",
      label:(
        <Flex align="center" gap={8}>
          <BellOutlined/>
          <span>Service Reminders</span>
          {expiredService>0 && <Badge count={expiredService} size="small" color="#e74c3c"/>}
        </Flex>
      ),
      children:<ServiceTab resolvedRole={resolvedRole}/>,
    },
    {
      key:"sales",
      label:(
        <Flex align="center" gap={8}>
          <ShoppingOutlined/>
          <span>Sales Reminders</span>
          {(overdueFollow+todayFollow)>0 &&
            <Badge count={overdueFollow+todayFollow} size="small" color="#e67e22"/>}
        </Flex>
      ),
      children:<SalesTab resolvedRole={resolvedRole}/>,
    },
  ];

  return (
    <AppLayout>
      <PageShell
        title="Reminders"
        subtitle={`Service & Sales follow-ups — ${dayjs().format("DD/MM/YYYY")}`}
        backPath={backPath}
        accentColor="#c0392b"
      >
        <Card bordered={false}
          style={{width:"100%",borderRadius:16,boxShadow:"0 4px 20px rgba(0,0,0,0.07)"}}>
          <Tabs
            defaultActiveKey="service"
            size="large"
            tabBarStyle={{marginBottom:20,borderBottom:"2px solid #f0f0f0"}}
            tabBarGutter={32}
            items={tabs.map(t=>({
              key:t.key,
              label:t.label,
              children:t.children,
            }))}
          />
        </Card>
      </PageShell>
    </AppLayout>
  );
}