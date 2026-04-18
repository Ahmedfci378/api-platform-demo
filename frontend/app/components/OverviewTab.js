"use client";
import { useState, useEffect } from "react";
import { api } from "../lib/api";

function StatCard({ label, value, sub, color = "var(--accent)" }) {
  return (
    <div
      className="card fade-in"
      style={{ position: "relative", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: color,
        }}
      />
      <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "10px" }}>
        {label}
      </div>
      <div style={{ fontSize: "32px", fontWeight: "700", color: "var(--text)", lineHeight: 1 }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "6px" }}>
          {sub}
        </div>
      )}
    </div>
  );
}

export default function OverviewTab({ session }) {
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getUsage(session.api_key.key)
      .then(setUsage)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [session.api_key.key]);

  const usagePercent = usage
    ? Math.round((usage.stats.total_calls / session.plan.call_limit) * 100)
    : 0;

  return (
    <div className="fade-in">
      <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 6px", color: "var(--text)" }}>
        Welcome back, {session.company.company_name} 👋
      </h1>
      <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: "0 0 32px" }}>
        Here's what's happening with your API usage.
      </p>

      {loading ? (
        <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>Loading stats...</div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "32px" }}>
            <StatCard
              label="Total Calls"
              value={usage?.stats.total_calls ?? 0}
              sub={`${usage?.stats.calls_remaining ?? session.plan.call_limit} remaining`}
              color="var(--accent)"
            />
            <StatCard
              label="Completed"
              value={usage?.stats.completed_calls ?? 0}
              sub="Successful calls"
              color="var(--accent2)"
            />
            <StatCard
              label="Failed"
              value={usage?.stats.failed_calls ?? 0}
              sub="Failed calls"
              color="var(--danger)"
            />
            <StatCard
              label="API Keys"
              value={usage?.stats.active_keys ?? 1}
              sub={`${usage?.stats.total_api_keys ?? 1} total`}
              color="var(--warning)"
            />
          </div>

          {/* Usage bar */}
          <div className="card" style={{ marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text)" }}>
                Plan Usage — {session.plan.name}
              </span>
              <span style={{ fontSize: "14px", color: "var(--text-muted)" }}>
                {usage?.stats.total_calls ?? 0} / {session.plan.call_limit.toLocaleString()} calls
              </span>
            </div>
            <div
              style={{
                height: "8px",
                background: "var(--surface2)",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${Math.min(usagePercent, 100)}%`,
                  background:
                    usagePercent > 80
                      ? "var(--danger)"
                      : usagePercent > 50
                      ? "var(--warning)"
                      : "var(--accent)",
                  borderRadius: "4px",
                  transition: "width 0.6s ease",
                }}
              />
            </div>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
              {usagePercent}% used
            </div>
          </div>

          {/* Recent calls */}
          {usage?.recent_calls?.length > 0 && (
            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>
                Recent Calls
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {usage.recent_calls.slice(0, 5).map((call) => (
                  <div
                    key={call.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      background: "var(--surface2)",
                      borderRadius: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span className={call.status === "completed" ? "tag-completed" : "tag-failed"}>
                        {call.status}
                      </span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text-muted)" }}>
                        {call.from_number} → {call.to_number}
                      </span>
                    </div>
                    <span style={{ color: "var(--text-muted)" }}>{call.duration}s</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
