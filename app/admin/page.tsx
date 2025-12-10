"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // PASSWORD RAHASIA (Hardcode dulu untuk demo ke klien)
    if (password === "admin123") {
      // Simpan sesi login di browser
      localStorage.setItem("isAdmin", "true");
      router.push("/admin/dashboard");
    } else {
      alert("Password salah, Bosku!");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 p-8 rounded-lg shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="bg-zinc-800 p-4 rounded-full">
            <Lock className="text-blue-500" size={32} />
          </div>
        </div>
        
        <h2 className="text-2xl font-black text-white text-center mb-2">LOGIN ADMIN</h2>
        <p className="text-zinc-500 text-center mb-8 text-sm">Masuk untuk atur stok Skena Logistik.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase">Password Rahasia</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 text-white p-3 rounded focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Masukkan password..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded transition-all"
          >
            BUKA DASHBOARD
          </button>
        </form>
      </div>
    </div>
  );
}