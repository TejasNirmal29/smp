import React from "react";
import AppLayout from "@layouts/index";
import PageShell from "@layouts/pagesshell";
import { Card, Typography, Flex } from "antd";
import { useCompanyPath, useAuth } from "@views/AuthContext.jsx";

const { Text } = Typography;
const BRAND = "#701a40";

const LINKS = [
  { label: "Company Website",   url: "https://iravya.com",         desc: "Visit the main company website" },
  { label: "Service Portal",    url: "https://service.iravya.com", desc: "External customer service portal" },
  { label: "Product Catalogue", url: "#",                          desc: "Browse all supported products" },
  { label: "Training Videos",   url: "#",                          desc: "Watch onboarding and feature walkthroughs" },
  { label: "Release Notes",     url: "#",                          desc: "See what's new in this version" },
];

export default function Other({ role = "manager" }) {
  const { user }     = useAuth();
  const resolvedRole = user?.role || role;
  const cp           = useCompanyPath();

  return (
    <AppLayout>
      <PageShell
        title="Other"
        subtitle="Useful links and resources"
        backPath={cp(`/${resolvedRole}/home`)}
        accentColor="#616a6b"
      >
        <Flex vertical gap={12} style={{ width: "100%", maxWidth: 600 }}>
          {LINKS.map((l, i) => (
            <Card
              key={i}
              hoverable
              bordered={false}
              style={{ borderRadius: 14, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              onClick={() => window.open(l.url, "_blank")}
            >
              <Flex justify="space-between" align="center">
                <div>
                  <Text strong style={{ display: "block" }}>{l.label}</Text>
                  <Text type="secondary" style={{ fontSize: 13 }}>{l.desc}</Text>
                </div>
                <Text style={{ color: BRAND, fontWeight: 600, fontSize: 16 }}>→</Text>
              </Flex>
            </Card>
          ))}
        </Flex>
      </PageShell>
    </AppLayout>
  );
}