import React, { useState } from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import {
  Table, Card, Tag, Typography, Flex, Button, DatePicker,
  Avatar, Select, Tooltip, Badge, Modal, Form, TimePicker,
  Row, Col, message, Progress,
} from "antd";
import {
  CheckCircleOutlined, CloseCircleOutlined,
  ClockCircleOutlined, CalendarOutlined, UserOutlined,
} from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";
import dayjs from "dayjs";

const { Text, Title } = Typography;
const { Option }      = Select;
const BRAND           = "#701a40";

/* ── Technicians ──────────────────────────────────────────── */
const TECHNICIANS = [
  { id:1, name:"Arjun Sharma",  city:"Mumbai" },
  { id:2, name:"Vijay Patil",   city:"Pune"   },
  { id:3, name:"Ravi Mehta",    city:"Nashik" },
  { id:4, name:"Suresh Kumar",  city:"Mumbai" },
];

/* ── Mock attendance log ──────────────────────────────────── */
/* Each entry: techId, date (YYYY-MM-DD), loginTime, logoutTime, status */
const buildMock = () => {
  const logs = [];
  const today = dayjs();
  // last 15 days
  for (let d = 14; d >= 0; d--) {
    const date = today.subtract(d, "day").format("YYYY-MM-DD");
    TECHNICIANS.forEach((t) => {
      // Ravi Mehta absent 3 days, Suresh 5 days — rest mostly present
      const absentIds = { 3: [1,4,8], 4: [0,3,5,9,12] };
      const absentDays = absentIds[t.id] || [];
      const isAbsent   = absentDays.includes(d);
      const isToday    = d === 0;

      if (isAbsent) {
        logs.push({ techId:t.id, date, loginTime:null, logoutTime:null, status:"Absent" });
      } else if (isToday) {
        // Today: Arjun & Vijay logged in, Suresh late, Ravi absent
        if (t.id === 1) logs.push({ techId:t.id, date, loginTime:"09:05", logoutTime:null,  status:"Present" });
        else if (t.id === 2) logs.push({ techId:t.id, date, loginTime:"09:18", logoutTime:null, status:"Present" });
        else if (t.id === 3) logs.push({ techId:t.id, date, loginTime:null,   logoutTime:null,  status:"Absent"  });
        else logs.push({ techId:t.id, date, loginTime:null, logoutTime:null, status:"Absent" });
      } else {
        const hr  = 9 + Math.floor(Math.random() * 2);
        const min = Math.floor(Math.random() * 30);
        const outHr  = 17 + Math.floor(Math.random() * 2);
        const outMin = Math.floor(Math.random() * 30);
        logs.push({
          techId:t.id, date,
          loginTime:  `${String(hr).padStart(2,"0")}:${String(min).padStart(2,"0")}`,
          logoutTime: `${String(outHr).padStart(2,"0")}:${String(outMin).padStart(2,"0")}`,
          status: hr > 9 || (hr===9 && min > 15) ? "Late" : "Present",
        });
      }
    });
  }
  return logs;
};

const STATUS_COLOR = {
  Present:"green",
  Absent: "red",
  Late:   "orange",
};

const STATUS_ICON = {
  Present:<CheckCircleOutlined style={{color:"#27ae60"}}/>,
  Absent: <CloseCircleOutlined style={{color:"#e74c3c"}}/>,
  Late:   <ClockCircleOutlined style={{color:"#e67e22"}}/>,
};

export default function Attendance({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  const [logs,        setLogs]       = useState(buildMock);
  const [viewMode,    setViewMode]   = useState("today");   // today | month | tech
  const [selectedDate,setSelDate]    = useState(dayjs());
  const [selectedTech,setSelTech]    = useState("all");
  const [markModal,   setMarkModal]  = useState(false);
  const [markForm]                   = Form.useForm();

  const today     = dayjs().format("YYYY-MM-DD");
  const monthStr  = selectedDate.format("YYYY-MM");

  /* ── Today's summary ── */
  const todayLogs = logs.filter(l => l.date === today);
  const presentToday  = todayLogs.filter(l=>l.status==="Present").length;
  const absentToday   = todayLogs.filter(l=>l.status==="Absent").length;
  const lateToday     = todayLogs.filter(l=>l.status==="Late").length;

  /* ── Filtered data based on view ── */
  const getFilteredLogs = () => {
    let base = logs;
    if (viewMode === "today")  base = base.filter(l => l.date === today);
    if (viewMode === "month")  base = base.filter(l => l.date.startsWith(monthStr));
    if (selectedTech !== "all") base = base.filter(l => l.techId === Number(selectedTech));
    return base;
  };

  const filteredLogs = getFilteredLogs();

  /* ── Mark attendance manually (manager) ── */
  const handleMark = (values) => {
    const { techId, date, status, loginTime, logoutTime } = values;
    const dateStr = date.format("YYYY-MM-DD");
    setLogs(prev => {
      const idx = prev.findIndex(l => l.techId === techId && l.date === dateStr);
      const entry = {
        techId,
        date: dateStr,
        loginTime:  loginTime  ? loginTime.format("HH:mm")  : null,
        logoutTime: logoutTime ? logoutTime.format("HH:mm") : null,
        status,
      };
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = entry;
        return updated;
      }
      return [...prev, entry];
    });
    message.success("Attendance updated!");
    setMarkModal(false);
    markForm.resetFields();
  };

  /* ── Monthly summary per technician ── */
  const monthlySummary = TECHNICIANS.map(t => {
    const tLogs   = logs.filter(l => l.date.startsWith(monthStr) && l.techId === t.id);
    const present = tLogs.filter(l => l.status === "Present").length;
    const late    = tLogs.filter(l => l.status === "Late").length;
    const absent  = tLogs.filter(l => l.status === "Absent").length;
    const total   = tLogs.length;
    const pct     = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
    return { ...t, present, late, absent, total, pct };
  });

  /* ── Table columns ── */
  const logColumns = [
    {
      title:"Technician", dataIndex:"techId", width:160,
      render:(id)=>{
        const t = TECHNICIANS.find(x=>x.id===id);
        return (
          <Flex align="center" gap={8}>
            <Avatar size={28} style={{background:BRAND,fontSize:11}}>
              {t?.name.split(" ").map(w=>w[0]).join("")}
            </Avatar>
            <Text strong style={{fontSize:13}}>{t?.name}</Text>
          </Flex>
        );
      },
    },
    {
      title:"Date", dataIndex:"date", width:110,
      render:(d)=>dayjs(d).format("DD MMM YYYY"),
      sorter:(a,b)=>dayjs(a.date).unix()-dayjs(b.date).unix(),
    },
    {
      title:"Status", dataIndex:"status", width:110,
      render:(s)=>(
        <Flex align="center" gap={6}>
          {STATUS_ICON[s]}
          <Tag color={STATUS_COLOR[s]} style={{margin:0}}>{s}</Tag>
        </Flex>
      ),
    },
    {
      title:"Login Time", dataIndex:"loginTime", width:110,
      render:(t)=>t
        ? <Text style={{color:"#27ae60",fontWeight:600}}>{t}</Text>
        : <Text type="secondary">—</Text>,
    },
    {
      title:"Logout Time", dataIndex:"logoutTime", width:110,
      render:(t)=>t
        ? <Text style={{color:BRAND,fontWeight:600}}>{t}</Text>
        : <Text type="secondary">—</Text>,
    },
 
  ];

  const summaryColumns = [
    {
      title:"Technician", dataIndex:"name", width:160,
      render:(n,r)=>(
        <Flex align="center" gap={8}>
          <Avatar size={28} style={{background:BRAND,fontSize:11}}>
            {n.split(" ").map(w=>w[0]).join("")}
          </Avatar>
          <div>
            <Text strong style={{fontSize:13}}>{n}</Text>
            <br/>
            <Text type="secondary" style={{fontSize:11}}>{r.city}</Text>
          </div>
        </Flex>
      ),
    },
    { title:"Present", dataIndex:"present", width:80,  align:"center", render:(v)=><Tag color="green">{v}</Tag>  },
    { title:"Late",    dataIndex:"late",    width:70,  align:"center", render:(v)=><Tag color="orange">{v}</Tag> },
    { title:"Absent",  dataIndex:"absent",  width:80,  align:"center", render:(v)=><Tag color="red">{v}</Tag>    },
    { title:"Total Days", dataIndex:"total",width:90,  align:"center" },
    {
      title:"Attendance %", dataIndex:"pct", width:160,
      render:(pct)=>(
        <Flex align="center" gap={8}>
          <Progress percent={pct} size="small" strokeColor={pct>=80?"#27ae60":pct>=60?"#e67e22":"#e74c3c"} style={{width:100,margin:0}}/>
          <Text strong style={{color:pct>=80?"#27ae60":pct>=60?"#e67e22":"#e74c3c"}}>{pct}%</Text>
        </Flex>
      ),
    },
  ];

  const backPath = resolvedRole==="manager"
    ? cp("/manager/home")
    : cp("/technician/home");

  return (
    <AppLayout>
      <PageShell
        title="Attendance"
        subtitle="Track daily login/logout — absent if not logged in"
        backPath={backPath}
        accentColor="#0e6655"
      >

        {/* ── Today summary strip ── */}
        <Row gutter={[12,12]} style={{width:"100%",maxWidth:800,marginBottom:20}}>
          {[
            { label:"Present Today",  value:presentToday,  color:"#27ae60", icon:<CheckCircleOutlined/> },
            { label:"Absent Today",   value:absentToday,   color:"#e74c3c", icon:<CloseCircleOutlined/> },
            { label:"Late Today",     value:lateToday,     color:"#e67e22", icon:<ClockCircleOutlined/> },
            { label:"Total Staff",    value:TECHNICIANS.length, color:BRAND, icon:<UserOutlined/>       },
          ].map(s=>(
            <Col xs={12} sm={6} key={s.label}>
              <Card bordered={false}
                style={{borderRadius:12,boxShadow:"0 2px 12px rgba(0,0,0,0.07)",textAlign:"center",borderTop:`3px solid ${s.color}`}}>
                <div style={{fontSize:28,fontWeight:700,color:s.color}}>{s.value}</div>
                <Text type="secondary" style={{fontSize:12}}>{s.label}</Text>
              </Card>
            </Col>
          ))}
        </Row>

        <Card bordered={false}
          style={{width:"100%",borderRadius:16,boxShadow:"0 4px 20px rgba(0,0,0,0.07)"}}>

          {/* Toolbar */}
          <Flex justify="space-between" align="center" wrap="wrap" gap={12} style={{marginBottom:16}}>
            <Flex align="center" gap={8} wrap="wrap">
              {/* View mode */}
              {[
                { key:"today",  label:"Today"          },
                { key:"month",  label:"This Month"     },
                { key:"summary",label:"Monthly Summary"},
              ].map(v=>(
                <Button key={v.key} size="small"
                  type={viewMode===v.key?"primary":"default"}
                  onClick={()=>setViewMode(v.key)}
                  style={viewMode===v.key?{background:BRAND,borderColor:BRAND}:{}}>
                  {v.label}
                </Button>
              ))}

              {/* Month picker — shown for month/summary view */}
              {(viewMode==="month"||viewMode==="summary") && (
                <DatePicker picker="month"
                  value={selectedDate}
                  onChange={v=>setSelDate(v||dayjs())}
                  format="MMM YYYY" size="small"
                  allowClear={false}/>
              )}

              {/* Technician filter — shown for today/month view */}
              {viewMode!=="summary" && (
                <Select value={selectedTech} onChange={setSelTech}
                  size="small" style={{width:160}}>
                  <Option value="all">All Technicians</Option>
                  {TECHNICIANS.map(t=>(
                    <Option key={t.id} value={String(t.id)}>{t.name}</Option>
                  ))}
                </Select>
              )}
            </Flex>

            {/* Mark attendance — manager only */}
            {resolvedRole==="manager" && (
              <Button type="primary" icon={<CalendarOutlined/>}
                style={{background:BRAND,borderColor:BRAND}}
                onClick={()=>setMarkModal(true)}>
                Mark Attendance
              </Button>
            )}
          </Flex>

          {/* Monthly summary table */}
          {viewMode==="summary" ? (
            <Table
              dataSource={monthlySummary}
              columns={summaryColumns}
              rowKey="id"
              size="small"
              pagination={false}
            />
          ) : (
            <Table
              dataSource={filteredLogs}
              columns={logColumns}
              rowKey={(r)=>`${r.techId}-${r.date}`}
              size="small"
              scroll={{x:680}}
              pagination={{pageSize:15,showSizeChanger:true}}
              rowClassName={(r)=>r.status==="Absent"?"bg-absent":""}
              onRow={(r)=>({
                style:{
                  background:r.status==="Absent"?"#fff5f5":
                             r.status==="Late"  ?"#fffbf0":"",
                },
              })}
            />
          )}
        </Card>

        {/* Mark Attendance Modal — manager only */}
        <Modal
          title="Mark / Update Attendance"
          open={markModal}
          onOk={()=>markForm.submit()}
          onCancel={()=>{setMarkModal(false);markForm.resetFields();}}
          okText="Save"
          okButtonProps={{style:{background:BRAND,borderColor:BRAND}}}
          destroyOnClose
        >
          <Form form={markForm} layout="vertical" onFinish={handleMark} style={{marginTop:12}}>
            <Form.Item label="Technician" name="techId" rules={[{required:true}]}>
              <Select placeholder="Select technician">
                {TECHNICIANS.map(t=>(
                  <Option key={t.id} value={t.id}>{t.name}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item label="Date" name="date" rules={[{required:true}]}>
              <DatePicker style={{width:"100%"}} format="DD/MM/YYYY" disabledDate={d=>d.isAfter(dayjs())}/>
            </Form.Item>

            <Form.Item label="Status" name="status" rules={[{required:true}]}>
              <Select placeholder="Select status">
                <Option value="Present"><Tag color="green">Present</Tag></Option>
                <Option value="Absent"><Tag color="red">Absent</Tag></Option>
                <Option value="Late"><Tag color="orange">Late</Tag></Option>
              </Select>
            </Form.Item>

            <Row gutter={16}>
              <Col xs={12}>
                <Form.Item label="Login Time" name="loginTime">
                  <TimePicker format="HH:mm" style={{width:"100%"}} minuteStep={5}/>
                </Form.Item>
              </Col>
              <Col xs={12}>
                <Form.Item label="Logout Time" name="logoutTime">
                  <TimePicker format="HH:mm" style={{width:"100%"}} minuteStep={5}/>
                </Form.Item>
              </Col>
            </Row>

            <Text type="secondary" style={{fontSize:12}}>
              If a technician does not log in to the app by end of day, their status is automatically marked as <Tag color="red" style={{margin:"0 2px"}}>Absent</Tag>.
            </Text>
          </Form>
        </Modal>

      </PageShell>
    </AppLayout>
  );
}