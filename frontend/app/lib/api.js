const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const api = {
  getPlans: () => request("/plans"),

  register: (body) =>
    request("/register", { method: "POST", body: JSON.stringify(body) }),

  getCompanies: () => request("/companies"),

  getApiKeys: (apiKey) =>
    request("/api-keys", { headers: { "x-api-key": apiKey } }),

  createApiKey: (apiKey) =>
    request("/api-keys", { method: "POST", headers: { "x-api-key": apiKey } }),

  revokeApiKey: (id, apiKey) =>
    request(`/api-keys/${id}`, { method: "DELETE", headers: { "x-api-key": apiKey } }),

  makeCall: (body, apiKey) =>
    request("/call", {
      method: "POST",
      headers: { "x-api-key": apiKey },
      body: JSON.stringify(body),
    }),

  getUsage: (apiKey) =>
    request("/usage", { headers: { "x-api-key": apiKey } }),
};
