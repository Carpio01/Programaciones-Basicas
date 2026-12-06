"use client";

import { useState, useEffect } from "react";
import { User, Lock, Eye, EyeOff } from "lucide-react";

export default function LoginScreen({ onLogin }: { onLogin: (token: string, role: "user" | "admin", username: string) => void }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("h2r_remember_user");
    if (savedUser) { setUsername(savedUser); setRememberMe(true); }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const url = isRegistering ? "http://127.0.0.1:7792/auth/register" : "http://127.0.0.1:7792/auth/login";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ username, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || "Credenciales incorrectas");
      }
      
      const data = await res.json();
      if (rememberMe) localStorage.setItem("h2r_remember_user", username);
      else localStorage.removeItem("h2r_remember_user");

      onLogin(data.access_token, data.role as "user" | "admin", username);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] relative font-sans text-gray-800">
      <div className="absolute top-0 left-0 w-full h-64 bg-gray-100/50 rounded-b-[40%] -z-10"></div>
      
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-16 h-16 bg-[#333] rounded-xl flex items-center justify-center relative shadow-lg">
              <div className="absolute -top-1 -right-1 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white">2</div>
              <div className="w-12 h-6 border-b-4 border-gray-400 rounded-b-full mb-2"></div>
              <div className="w-8 h-4 bg-gray-500 rounded-t-sm"></div>
            </div>
            <div className="flex flex-col leading-none">
              <h1 className="text-4xl font-extrabold tracking-tighter text-gray-900">H<span className="text-purple-600">2</span>R</h1>
              <span className="text-xs font-bold tracking-widest text-gray-600 uppercase">Vehicle Advisor</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full max-w-md border border-gray-100">
          <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">
            {isRegistering ? "Crear Cuenta" : "Iniciar Sesión"}
          </h2>

          {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm text-center border border-red-100">{error}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="relative">
              <User className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
              <input type="text" placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition" required />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
              <input type={showPassword ? "text" : "password"} placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 outline-none transition" required />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600 transition">
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {!isRegistering && (
              <div className="flex items-center justify-between text-sm mt-1">
                <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
                  Recordarme
                </label>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full bg-[#7C3AED] hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition mt-2 shadow-md shadow-purple-200 disabled:opacity-70">
              {loading ? "Procesando..." : (isRegistering ? "REGISTRARSE" : "ENTRAR")}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-600">
            {isRegistering ? "¿Ya tienes cuenta? " : "¿No tienes cuenta? "}
            <button type="button" onClick={() => { setIsRegistering(!isRegistering); setError(""); setPassword(""); }} className="text-purple-600 font-semibold hover:underline">
              {isRegistering ? "Inicia Sesión" : "Regístrate aquí"}
            </button>
          </div>
        </div>
      </div>

      <footer className="w-full bg-white border-t border-gray-200 py-4 px-8 flex justify-between items-center text-xs text-gray-500 mt-auto">
        <div>Versión 2.0.1 - Soporte</div>
      </footer>
    </div>
  );
}
