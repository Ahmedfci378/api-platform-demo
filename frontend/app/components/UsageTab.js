"use client";
import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function UsageTab({ session }) {
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsage = async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true);
    try {
      const data = await api.getUsage(session.api_key.key);
      setUsage(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsage();
  }, []);

  if (loading) {
    return <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>Loading usage data...</div>;
  }

  return (
    <div className="fade-in">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 4px", color: "var(--text)" }}>
            Usage Analytics
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
            Endpoint usage and call logs for your account.
          </p>
        </div>
        <button
          className="btn-primary"
          onClick={() => fetchUsage(true)}
          disabled={refreshing}
          style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" }}
        >
          {refreshing ? <span className="spinner" style={{ borderTopColor: "var(--text)" }} /> : "↻"}
          Refresh
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Endpoint usage */}
        <div className="card">
          <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>
            Endpoint Requests
          </h3>
          {usage?.usage_logs?.length === 0 ? (
            <div style={{ color: "var(--text-muted)", fontSize: "13px" }}>No endpoint usage yet.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {usage?.usage_logs?.map((log) => {
                const maxCount = Math.max(...(usage.usage_logs.map((l) => l.request_count) || [1]));
                const pct = Math.round((log.request_count / maxCount) * 100);
                return (
                  <div key={log.id}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--text)" }}>
                        {log.endpoint}
                      </span>
                      <span style={{ color: "var(--text-muted)" }}>{log.request_count} reqs</span>
                    </div>
                    <div
                      style={{
                        height: "4px",
                        background: "var(--surface2)",
                        borderRadius: "2px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${pct}%`,
                          background: "var(--accent)",
                          borderRadius: "2px",
                          transition: "width 0.6s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Plan summary */}
        <div className="card">
          <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>
            Plan Summary
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { label: "Plan", value: usage?.plan?.name, accent: "var(--accent)" },
              { label: "Call Limit", value: usage?.plan?.call_limit?.toLocaleString() },
              { label: "Calls Used", value: usage?.stats?.total_calls },
              { label: "Calls Remaining", value: usage?.stats?.calls_remaining, accent: "var(--accent2)" },
              { label: "Completed", value: usage?.stats?.completed_calls, accent: "var(--accent2)" },
              { label: "Failed", value: usage?.stats?.failed_calls, accent: "var(--danger)" },
              {
                label: "Total Duration",
                value: `${usage?.stats?.total_duration_seconds ?? 0}s`,
              },
              { label: "Active Keys", value: usage?.stats?.active_keys },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  padding: "8px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>{row.label}</span>
                <span style={{ fontWeight: "600", color: row.accent || "var(--text)" }}>{row.value ?? "—"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent calls table */}
      {usage?.recent_calls?.length > 0 && (
        <div className="card" style={{ marginTop: "24px" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text)" }}>
            Recent Calls
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr>
                  {["ID", "From", "To", "Status", "Duration", "Time"].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "8px 12px",
                        color: "var(--text-muted)",
                        fontWeight: "500",
                        borderBottom: "1px solid var(--border)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {usage.recent_calls.map((call) => (
                  <tr
                    key={call.id}
                    style={{ borderBottom: "1px solid var(--border)" }}
                  >
                    <td
                      style={{
                        padding: "10px 12px",
                        fontFamily: "'JetBrains Mono', monospace",
                        color: "var(--text-muted)",
                        fontSize: "11px",
                      }}
                    >
                      {call.id.substring(0, 8)}...
                    </td>
                    <td style={{ padding: "10px 12px", color: "var(--text)" }}>{call.from_number}</td>
                    <td style={{ padding: "10px 12px", color: "var(--text)" }}>{call.to_number}</td>
                    <td style={{ padding: "10px 12px" }}>
                      <span className={call.status === "completed" ? "tag-completed" : "tag-failed"}>
                        {call.status}
                      </span>
                    </td>
                    <td style={{ padding: "10px 12px", color: "var(--text)" }}>{call.duration}s</td>
                    <td style={{ padding: "10px 12px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                      {new Date(call.created_at).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
