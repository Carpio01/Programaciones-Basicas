"use client";

import { useState } from "react";
import LoginScreen from "@/components/LoginScreen";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<"user" | "admin">("user");
  const [username, setUsername] = useState<string>("");

  const handleLogin = (t: string, r: "user" | "admin", u: string) => {
    setToken(t);
    setRole(r);
    setUsername(u);
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-gray-800 font-sans">
      {!token ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <Dashboard 
          token={token} 
          role={role} 
          username={username}
          onLogout={() => { setToken(null); setRole("user"); setUsername(""); }} 
        />
      )}
    </main>
  );
}