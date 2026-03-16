import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table, Button, Modal, Form, Select, DatePicker,
  Card, Typography, Flex, Tag, message, Row, Col, Input, Statistic,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;
const { Text } = Typography;
const BRAND = "#701a40";

const LEAVE_TYPES = ["Casual Leave","Sick Leave","Earned Leave","Half Day","Comp Off","Unpaid Leave"];

const MOCK = [
  { id:1, appliedOn:"2026-03-12", employee:"Arjun Sharma",  type:"Casual Leave", from:"2026-03-18", to:"2026-03-19", days:2, reason:"Personal work",   status:"Approved" },
  { id:2, appliedOn:"2026-03-14", employee:"Vijay Patil",   type:"Sick Leave",   from:"2026-03-15", to:"2026-03-15", days:1, reason:"Fever",           status:"Approved" },
  { id:3, appliedOn:"2026-03-15", employee:"Ravi Mehta",    type:"Earned Leave", from:"2026-03-20", to:"2026-03-22", days:3, reason:"Family function", status:"Pending"  },
  { id:4, appliedOn:"2026-03-16", employee:"Suresh Kumar",  type:"Half Day",     from:"2026-03-16", to:"2026-03-16", days:0.5, reason:"Appointment",  status:"Pending"  },
];

const BALANCE = { "Casual Leave":6, "Sick Leave":4, "Earned Leave":10, "Half Day":2, "Comp Off":1, "Unpaid Leave":0 };

export default function HrLeave({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  const [data, setData]   = useState(MOCK);
  const [modal, setModal] = useState(false);
  const [form]            = Form.useForm();

  const myData = resolvedRole === "technician"
    ? data.filter((r) => r.employee === (user?.name || ""))
    : data;

  const approve = (id) => setData((p) => p.map((r) => r.id===id ? {...r, status:"Approved"} : r));
  const reject  = (id) => setData((p) => p.map((r) => r.id===id ? {...r, status:"Rejected"} : r));

  const onFinish = (values) => {
    const from = values.dateRange[0];
    const to   = values.dateRange[1];
    const days = to.diff(from, "day") + 1;
    setData((p) => [...p, {
      ...values,
      id: p.length + 1,
      appliedOn: dayjs().format("YYYY-MM-DD"),
      employee: user?.name || "Technician",
      from: from.format("YYYY-MM-DD"),
      to:   to.format("YYYY-MM-DD"),
      days,
      status: "Pending",
    }]);
    message.success("Leave request submitted!");
    setModal(false); form.resetFields();
  };

  const cols = [
    { title:"Sr",         dataIndex:"id",         width:50 },
    { title:"Applied On", dataIndex:"appliedOn",  width:100, render:(d)=>dayjs(d).format("DD/MM/YY") },
    { title:"Employee",   dataIndex:"employee",   width:140 },
    { title:"Type",       dataIndex:"type",       width:130, render:(t)=><Tag color="blue">{t}</Tag> },
    { title:"From",       dataIndex:"from",       width:95,  render:(d)=>dayjs(d).format("DD/MM/YY") },
    { title:"To",         dataIndex:"to",         width:95,  render:(d)=>dayjs(d).format("DD/MM/YY") },
    { title:"Days",       dataIndex:"days",       width:65,  align:"center" },
    { title:"Reason",     dataIndex:"reason",     width:160 },
    { title:"Status",     dataIndex:"status",     width:100, render:(s)=><Tag color={s==="Approved"?"green":s==="Rejected"?"red":"orange"}>{s}</Tag> },
    ...(resolvedRole==="manager" ? [{
      title:"Action", width:150,
      render:(_,r)=>r.status==="Pending"?(
        <Flex gap={6}>
          <Button size="small" type="primary" style={{background:"#27ae60",borderColor:"#27ae60"}} onClick={()=>approve(r.id)}>Approve</Button>
          <Button size="small" danger onClick={()=>reject(r.id)}>Reject</Button>
        </Flex>
      ):null,
    }]:[]),
  ];

  return (
    <AppLayout>
      <PageShell title="HR & Leave" subtitle="Apply for leave and track approvals"
        backPath={cp(`/${resolvedRole}/home`)} accentColor="#1a5276">

        {/* Leave balance — technician only */}
        {resolvedRole === "technician" && (
          <Card bordered={false} style={{width:"100%",maxWidth:700,borderRadius:16,boxShadow:"0 4px 20px rgba(0,0,0,0.07)",marginBottom:20}}>
            <Text strong style={{display:"block",marginBottom:12}}>Your Leave Balance</Text>
            <Flex wrap="wrap" gap={12}>
              {Object.entries(BALANCE).map(([type, bal]) => (
                <Card key={type} size="small" style={{borderRadius:10,minWidth:120,textAlign:"center",background:"#f8f9fa"}}>
                  <Text type="secondary" style={{fontSize:11,display:"block"}}>{type}</Text>
                  <Text strong style={{fontSize:20,color:bal>0?"#1a5276":"#c0392b"}}>{bal}</Text>
                  <Text type="secondary" style={{fontSize:11,display:"block"}}>days left</Text>
                </Card>
              ))}
            </Flex>
          </Card>
        )}

        <Card bordered={false} style={{width:"100%",borderRadius:16,boxShadow:"0 4px 20px rgba(0,0,0,0.07)"}}>
          <Flex justify="space-between" align="center" style={{marginBottom:16}}>
            <Text strong>Leave Requests</Text>
            <Button type="primary" icon={<PlusOutlined />}
              style={{background:BRAND,borderColor:BRAND}} onClick={()=>setModal(true)}>
              Apply Leave
            </Button>
          </Flex>
          <Table dataSource={myData} columns={cols} rowKey="id" size="small" scroll={{x:1000}} pagination={{pageSize:10}}/>
        </Card>

        <Modal title="Apply for Leave" open={modal}
          onOk={()=>form.submit()} onCancel={()=>{setModal(false);form.resetFields();}}
          okText="Submit" okButtonProps={{style:{background:BRAND,borderColor:BRAND}}} destroyOnClose>
          <Form form={form} layout="vertical" onFinish={onFinish} style={{marginTop:12}}>
            <Form.Item label="Leave Type" name="type" rules={[{required:true}]}>
              <Select placeholder="Select leave type">
                {LEAVE_TYPES.map(t=><Option key={t} value={t}>{t}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item label="Date Range" name="dateRange" rules={[{required:true}]}>
              <DatePicker.RangePicker style={{width:"100%"}} format="DD/MM/YYYY"/>
            </Form.Item>
            <Form.Item label="Reason" name="reason" rules={[{required:true}]}>
              <TextArea rows={3} placeholder="Reason for leave..." maxLength={200} showCount/>
            </Form.Item>
          </Form>
        </Modal>
      </PageShell>
    </AppLayout>
  );
}