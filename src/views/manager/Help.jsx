import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Card, Collapse, Typography, Flex, message } from "antd";
import { MailOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";

const { Text, Title, Paragraph } = Typography;
const { Panel } = Collapse;
const BRAND = "#701a40";

const FAQS = [
  { q: "How do I add a new service call?",    a: "Go to Add Call from the home screen. Fill in the company, POC details, product type, and issue description, then click Add Call." },
  { q: "How do I close a call?",              a: "Open All Calls, find the call, click Close Call, fill in what was fixed, full work notes, upload proof photos, then submit." },
  { q: "How do I log travel expenses?",        a: "Go to Travel from the home screen. Click Log Travel, enter from/to locations and km for pickup and drop. The amount is calculated automatically." },
  { q: "How do I apply for leave?",            a: "Go to HR & Leave and click Apply Leave. Select the type, date range, and reason, then submit for manager approval." },
  { q: "How do I issue a spare part?",         a: "Go to Spare Parts and click Issue Part. Select the part from the catalogue and enter quantity." },
  { q: "What is a service reminder?",          a: "A reminder is set by the manager for recurring services like AMC renewals. You can view upcoming, ongoing, and expired reminders." },
];

export default function Help({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  return (
    <AppLayout>
      <PageShell
        title="Help"
        subtitle="Frequently asked questions and support"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#5d6d7e"
      >
        <Card
          bordered={false}
          style={{ width: "100%", maxWidth: 720, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.07)", marginBottom: 20 }}
        >
          <Title level={5} style={{ marginBottom: 16 }}>Frequently Asked Questions</Title>
          <Collapse accordion bordered={false} style={{ background: "transparent" }}>
            {FAQS.map((f, i) => (
              <Panel
                key={i}
                header={<Text strong>{f.q}</Text>}
                style={{ marginBottom: 8, borderRadius: 10, border: "1px solid #f0f0f0", overflow: "hidden" }}
              >
                <Paragraph style={{ margin: 0, color: "#555" }}>{f.a}</Paragraph>
              </Panel>
            ))}
          </Collapse>
        </Card>

        <Card
          bordered={false}
          style={{ width: "100%", maxWidth: 720, borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}
        >
          <Flex align="center" gap={10} style={{ marginBottom: 8 }}>
            <MailOutlined style={{ color: BRAND, fontSize: 18 }} />
            <Title level={5} style={{ margin: 0 }}>Still need help?</Title>
          </Flex>
          <Text type="secondary">Contact your system administrator or email support at </Text>
          <Text style={{ color: BRAND, fontWeight: 600 }}>support@iravya.com</Text>
        </Card>
      </PageShell>
    </AppLayout>
  );
}