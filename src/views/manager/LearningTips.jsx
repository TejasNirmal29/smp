import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Card, Typography, Flex, Tag } from "antd";
import { BulbOutlined } from "@ant-design/icons";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";

const { Text } = Typography;
const BRAND = "#701a40";

const TIPS = [
  { tag: "Call Management", tip: "Always update call status immediately after completing a job — it helps managers track progress in real time." },
  { tag: "Travel",          tip: "Log your travel km the same day. Delays can cause inaccurate payout calculations." },
  { tag: "Spare Parts",     tip: "Check the spare parts catalogue before ordering externally — the part may already be in stock." },
  { tag: "Enquiry",         tip: "Use color codes to mark lead temperature: Red = Hot, Orange = Warm, Blue = Cold, Green = Closed." },
  { tag: "Reminders",       tip: "Check the Reminders section daily for AMC renewals and upcoming service dues." },
  { tag: "Photos",          tip: "Always upload clear proof photos when closing a call — this protects you and creates a service record." },
  { tag: "Performance",     tip: "Check your leaderboard rank weekly and aim to close pending calls before month-end for better commission." },
];

export default function LearningTips({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  return (
    <AppLayout>
      <PageShell
        title="Learning Tips"
        subtitle="Quick tips to get the most out of the system"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#b7950b"
      >
        <Flex vertical gap={14} style={{ width: "100%", maxWidth: 680 }}>
          {TIPS.map((t, i) => (
            <Card
              key={i}
              bordered={false}
              style={{
                borderRadius: 0,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                borderLeft: `4px solid ${BRAND}`,
              }}
            >
              <Flex align="flex-start" gap={12}>
                <BulbOutlined style={{ color: "#b7950b", fontSize: 18, marginTop: 2, flexShrink: 0 }} />
                <div>
                  <Tag color="gold" style={{ marginBottom: 6, fontSize: 11 }}>{t.tag}</Tag>
                  <Text style={{ display: "block", color: "#444", lineHeight: 1.6 }}>{t.tip}</Text>
                </div>
              </Flex>
            </Card>
          ))}
        </Flex>
      </PageShell>
    </AppLayout>
  );
}