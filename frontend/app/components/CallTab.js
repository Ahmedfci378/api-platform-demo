"use client";
import { useState } from "react";
import { api } from "../lib/api";

export default function CallTab({ session }) {
  const [form, setForm] = useState({ from_number: "+1 555 000 0000", to_number: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const handleCall = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await api.makeCall(form, session.api_key.key);
      setResult(data.call);
      setHistory((prev) => [data.call, ...prev].slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
      {/* Left: form */}
      <div>
        <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 4px", color: "var(--text)" }}>
          Make a Call
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: "0 0 24px" }}>
          Simulate a call using your API key.
        </p>

        <div className="card">
          {/* Auth header display */}
          <div
            style={{
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "10px 14px",
              marginBottom: "20px",
              fontSize: "12px",
            }}
          >
            <div style={{ color: "var(--text-muted)", marginBottom: "4px" }}>x-api-key header</div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "var(--accent2)",
                wordBreak: "break-all",
              }}
            >
              {session.api_key.key}
            </div>
          </div>

          <form onSubmit={handleCall} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", marginBottom: "6px" }}>
                From Number
              </label>
              <input
                className="input-field"
                type="text"
                placeholder="+1 555 000 0001"
                value={form.from_number}
                onChange={(e) => setForm({ ...form, from_number: e.target.value })}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", marginBottom: "6px" }}>
                To Number *
              </label>
              <input
                className="input-field"
                type="text"
                placeholder="+20 100 000 0000"
                value={form.to_number}
                onChange={(e) => setForm({ ...form, to_number: e.target.value })}
                required
              />
            </div>

            {error && (
              <div
                style={{
                  background: "rgba(255,77,109,0.1)",
                  border: "1px solid rgba(255,77,109,0.3)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "var(--danger)",
                }}
              >
                {error}
              </div>
            )}

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : "◎"}
              {loading ? "Initiating..." : "Initiate Call"}
            </button>
          </form>

          {/* Result */}
          {result && (
            <div
              style={{
                marginTop: "20px",
                padding: "16px",
                background: result.status === "completed" ? "rgba(0,229,160,0.07)" : "rgba(255,77,109,0.07)",
                border: `1px solid ${result.status === "completed" ? "rgba(0,229,160,0.2)" : "rgba(255,77,109,0.2)"}`,
                borderRadius: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <span className={result.status === "completed" ? "tag-completed" : "tag-failed"}>
                  {result.status}
                </span>
                <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--text)" }}>
                  Call {result.status === "completed" ? "Completed" : "Failed"}
                </span>
              </div>
              <div style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace" }}>
                <div>ID: {result.id}</div>
                <div>Duration: {result.duration}s</div>
                <div>Time: {new Date(result.created_at).toLocaleTimeString()}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: history */}
      <div>
        <h2 style={{ fontSize: "16px", fontWeight: "600", margin: "0 0 16px", color: "var(--text)" }}>
          Call History (this session)
        </h2>
        {history.length === 0 ? (
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              padding: "48px 24px",
              textAlign: "center",
              color: "var(--text-muted)",
              fontSize: "14px",
            }}
          >
            No calls yet. Make your first call!
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {history.map((call, i) => (
              <div
                key={call.id}
                className="card fade-in"
                style={{ padding: "14px 16px" }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span className={call.status === "completed" ? "tag-completed" : "tag-failed"}>
                    {call.status}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    {call.duration}s
                  </span>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "var(--text-muted)" }}>
                  {call.from_number} → {call.to_number}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
