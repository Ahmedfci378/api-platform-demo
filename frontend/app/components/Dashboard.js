"use client";
import { useState } from "react";
import OverviewTab from "./OverviewTab";
import ApiKeysTab from "./ApiKeysTab";
import CallTab from "./CallTab";
import UsageTab from "./UsageTab";

const TABS = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "keys", label: "API Keys", icon: "⬡" },
  { id: "call", label: "Make a Call", icon: "◎" },
  { id: "usage", label: "Usage", icon: "◫" },
];

export default function Dashboard({ session, onLogout }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [copied, setCopied] = useState(false);

  const copyKey = () => {
    navigator.clipboard.writeText(session.api_key.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <header
        style={{
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          height: "60px",
          gap: "16px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginRight: "auto" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "var(--accent)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            ⚡
          </div>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "16px",
              fontWeight: "600",
              color: "var(--text)",
            }}
          >
            API Platform
          </span>
        </div>

        {/* Company info */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "6px 14px",
            background: "var(--surface2)",
            borderRadius: "8px",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              background: "var(--accent)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: "700",
              color: "white",
            }}
          >
            {session.company.company_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", color: "var(--text)", lineHeight: 1.2 }}>
              {session.company.company_name}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.2 }}>
              {session.plan.name} Plan
            </div>
          </div>
        </div>

        {/* Active key pill */}
        <button
          onClick={copyKey}
          title="Click to copy"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 12px",
            background: "rgba(0,229,160,0.07)",
            border: "1px solid rgba(0,229,160,0.2)",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "var(--accent2)" }}>
            {copied ? "Copied!" : session.api_key.key.substring(0, 20) + "..."}
          </span>
        </button>

        <button
          onClick={onLogout}
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            color: "var(--text-muted)",
            padding: "6px 14px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "13px",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
        >
          Logout
        </button>
      </header>

      {/* Tabs */}
      <div
        style={{
          background: "var(--surface)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
          display: "flex",
          gap: "4px",
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: "transparent",
              border: "none",
              borderBottom: `2px solid ${activeTab === tab.id ? "var(--accent)" : "transparent"}`,
              color: activeTab === tab.id ? "var(--text)" : "var(--text-muted)",
              padding: "14px 16px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: activeTab === tab.id ? "600" : "400",
              fontFamily: "'DM Sans', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.2s",
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <main style={{ flex: 1, padding: "32px 24px", maxWidth: "1100px", width: "100%", margin: "0 auto" }}>
        {activeTab === "overview" && <OverviewTab session={session} />}
        {activeTab === "keys" && <ApiKeysTab session={session} />}
        {activeTab === "call" && <CallTab session={session} />}
        {activeTab === "usage" && <UsageTab session={session} />}
      </main>
    </div>
  );
}
