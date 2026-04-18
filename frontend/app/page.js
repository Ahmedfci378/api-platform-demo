"use client";
import { useState } from "react";
import RegisterPanel from "./components/RegisterPanel";
import Dashboard from "./components/Dashboard";

export default function Home() {
  const [session, setSession] = useState(null); // { company, api_key, plan }

  if (!session) {
    return <RegisterPanel onRegistered={setSession} />;
  }

  return <Dashboard session={session} onLogout={() => setSession(null)} />;
}
