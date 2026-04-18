"use client";
import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function ApiKeysTab({ session }) {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [revoking, setRevoking] = useState(null);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const fetchKeys = async () => {
    try {
      const data = await api.getApiKeys(session.api_key.key);
      setKeys(data.api_keys);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleCreate = async () => {
    setCreating(true);
    setError("");
    try {
      await api.createApiKey(session.api_key.key);
      await fetchKeys();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (id) => {
    setRevoking(id);
    setError("");
    try {
      await api.revokeApiKey(id, session.api_key.key);
      await fetchKeys();
    } catch (err) {
      setError(err.message);
    } finally {
      setRevoking(null);
    }
  };

  const copyKey = (id, key) => {
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fade-in">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 4px", color: "var(--text)" }}>
            API Keys
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
            Manage your API keys for authenticating requests.
          </p>
        </div>
        <button className="btn-primary" onClick={handleCreate} disabled={creating}>
          {creating ? <span className="spinner" /> : "+"}
          {creating ? "Creating..." : "New Key"}
        </button>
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
            marginBottom: "16px",
          }}
        >
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>Loading keys...</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {keys.map((k) => (
            <div
              key={k.id}
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                opacity: k.status === "revoked" ? 0.6 : 1,
                transition: "opacity 0.2s",
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <span className={k.status === "active" ? "tag-active" : "tag-revoked"}>
                    {k.status}
                  </span>
                  {k.key === session.api_key.key && (
                    <span
                      style={{
                        fontSize: "11px",
                        color: "var(--accent)",
                        background: "rgba(108,99,255,0.1)",
                        padding: "2px 8px",
                        borderRadius: "20px",
                      }}
                    >
                      current
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "13px",
                    color: "var(--text)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {k.key}
                </div>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                  Created {new Date(k.created_at).toLocaleString()}
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                {k.status === "active" && (
                  <button
                    onClick={() => copyKey(k.id, k.key)}
                    style={{
                      background: "var(--surface2)",
                      border: "1px solid var(--border)",
                      color: copiedId === k.id ? "var(--accent2)" : "var(--text-muted)",
                      padding: "6px 14px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "13px",
                      transition: "all 0.2s",
                    }}
                  >
                    {copiedId === k.id ? "Copied!" : "Copy"}
                  </button>
                )}
                {k.status === "active" && k.key !== session.api_key.key && (
                  <button
                    className="btn-danger"
                    onClick={() => handleRevoke(k.id)}
                    disabled={revoking === k.id}
                  >
                    {revoking === k.id ? "Revoking..." : "Revoke"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
