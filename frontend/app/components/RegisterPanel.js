"use client";
import { useState, useEffect } from "react";
import { api } from "../lib/api";

export default function RegisterPanel({ onRegistered }) {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({ company_name: "", logo_url: "", plan_id: "plan_starter" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getPlans().then((d) => setPlans(d.plans)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api.register(form);
      onRegistered({
        company: data.company,
        api_key: data.api_key,
        plan: data.plan,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        padding: "24px",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          opacity: 0.25,
          pointerEvents: "none",
        }}
      />

      <div
        className="fade-in"
        style={{
          width: "100%",
          maxWidth: "480px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                background: "var(--accent)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
              }}
            >
              ⚡
            </div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "20px",
                fontWeight: "600",
                color: "var(--text)",
              }}
            >
              API Platform
            </span>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
            Register your company and get your API key
          </p>
        </div>

        <div className="card">
          <h2
            style={{
              margin: "0 0 24px",
              fontSize: "18px",
              fontWeight: "600",
              color: "var(--text)",
            }}
          >
            Create Account
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", marginBottom: "6px" }}>
                Company Name *
              </label>
              <input
                className="input-field"
                type="text"
                placeholder="Acme Inc."
                value={form.company_name}
                onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                required
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", marginBottom: "6px" }}>
                Logo URL
              </label>
              <input
                className="input-field"
                type="url"
                placeholder="https://example.com/logo.png"
                value={form.logo_url}
                onChange={(e) => setForm({ ...form, logo_url: e.target.value })}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "13px", color: "var(--text-muted)", marginBottom: "8px" }}>
                Plan
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {plans.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setForm({ ...form, plan_id: plan.id })}
                    style={{
                      background: form.plan_id === plan.id ? "rgba(108, 99, 255, 0.15)" : "var(--surface2)",
                      border: `1px solid ${form.plan_id === plan.id ? "var(--accent)" : "var(--border)"}`,
                      borderRadius: "8px",
                      padding: "12px 8px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "13px", fontWeight: "600", color: "var(--text)" }}>
                      {plan.name}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                      {plan.call_limit.toLocaleString()} calls
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: plan.price === 0 ? "var(--accent2)" : "var(--accent)",
                        marginTop: "4px",
                      }}
                    >
                      {plan.price === 0 ? "Free" : `$${plan.price}/mo`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div
                style={{
                  background: "rgba(255, 77, 109, 0.1)",
                  border: "1px solid rgba(255, 77, 109, 0.3)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  fontSize: "13px",
                  color: "var(--danger)",
                }}
              >
                {error}
              </div>
            )}

            <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: "4px" }}>
              {loading ? <span className="spinner" /> : "⚡"}
              {loading ? "Registering..." : "Register & Get API Key"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: "var(--text-muted)" }}>
          Make sure the backend is running on{" "}
          <span className="code-text">localhost:4000</span>
        </p>
      </div>
    </div>
  );
}
