import React, { useState } from "react";
import { supabase } from "../../supabaseClient";
import MdnhLogo from "../../components/MdnhLogo";

export default function AdminLogin({ onLoginSuccess, onBackToWeb }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      if (data?.session && onLoginSuccess) {
        onLoginSuccess(data.session);
      }
    } catch (err) {
      console.error("Login gagal:", err);
      setErrorMsg(
        err.message === "Invalid login credentials"
          ? "Email atau kata sandi tidak sesuai. Silakan periksa kembali."
          : err.message || "Gagal masuk ke portal admin.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#072E16] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#A8D13F 1.5px, transparent 1.5px), radial-gradient(#F2B632 1.5px, #072E16 1.5px)",
          backgroundSize: "44px 44px",
          backgroundPosition: "0 0, 22px 22px",
        }}
      />

      <div className="relative z-10 w-full max-w-md bg-[#F7F1E6] text-[#14301D] rounded-3xl p-7 sm:p-9 shadow-2xl border border-[#F2B632]/30 space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-flex p-2.5 rounded-2xl bg-white shadow-sm border border-[#0C4A24]/10">
            <MdnhLogo className="w-14 h-14" />
          </div>
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#0C4A24]/10 text-[#0C4A24] text-[11px] font-bold uppercase tracking-wider">
              Portal Pengurus MDNH
            </span>
            <h1 className="text-2xl font-bold text-[#0C4A24] mt-1.5">
              Masuk ke Panel Admin
            </h1>
            <p className="text-xs sm:text-sm text-[#14301D]/75 mt-1">
              Kelola tampilan beranda, galeri foto, program kelas, dan artikel
              Madrasah Diniyah Nur Hidayah.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-sm">
          <div>
            <label className="block font-semibold text-[#0C4A24] mb-1.5">
              Email Pengurus
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="admin@mdnh.or.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#0C4A24] mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="Masukkan kata sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-16 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#0C4A24] hover:underline cursor-pointer"
              >
                {showPassword ? "Sembunyi" : "Lihat"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-[#0C4A24] text-[#F2B632] font-bold shadow-md transition-all duration-300 hover:bg-[#0C4A24]/90 hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Memverifikasi..." : "Masuk ke Dashboard →"}
          </button>
        </form>

        <div className="pt-3 border-t border-[#0C4A24]/10 text-center">
          <button
            type="button"
            onClick={onBackToWeb}
            className="text-xs font-semibold text-[#0C4A24] hover:underline cursor-pointer"
          >
            ← Kembali ke Halaman Utama Website
          </button>
        </div>
      </div>
    </div>
  );
}
