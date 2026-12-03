import React, { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "../../supabaseClient";
import MdnhLogo from "../../components/MdnhLogo";
import AdminSlider from "./AdminSlider";
import AdminArtikel from "./AdminArtikel";

const ADMIN_TABS = [
  { id: "dashboard", label: "Dashboard", shortLabel: "Dashboard" },
  {
    id: "slider",
    label: "Gambar Slider Beranda",
    shortLabel: "Slider Beranda",
  },
  { id: "artikel", label: "Kelola Artikel", shortLabel: "Kelola Artikel" },
];

export default function AdminDashboard({ session, onLogout, onBackToWeb }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({
    slides: 0,
    articles: 0,
  });
  const [latestArticles, setLatestArticles] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const loadDashboardSummary = useCallback(async () => {
    if (!isMountedRef.current) return;
    setLoadingStats(true);
    setStatsError("");

    try {
      const [slidesRes, articlesRes] = await Promise.all([
        supabase
          .from("hero_slides")
          .select("id", { count: "exact", head: true }),
        supabase
          .from("articles")
          .select("id, title, pilar, author", { count: "exact" })
          .order("id", { ascending: false })
          .limit(5),
      ]);

      if (!isMountedRef.current) return;

      if (slidesRes.error || articlesRes.error) {
        setStatsError(
          slidesRes.error?.message ||
            articlesRes.error?.message ||
            "Sebagian data ringkasan gagal dimuat dari database.",
        );
      }

      setStats({
        slides: slidesRes?.count ?? 0,
        articles: articlesRes?.count ?? 0,
      });
      setLatestArticles(articlesRes?.data || []);
    } catch (err) {
      if (isMountedRef.current) {
        setStatsError(
          err?.message || "Gagal terhubung ke database untuk memuat ringkasan.",
        );
      }
    } finally {
      if (isMountedRef.current) {
        setLoadingStats(false);
      }
    }
  }, []);

  useEffect(() => {
    loadDashboardSummary();
  }, [loadDashboardSummary]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
      if (onLogout) onLogout();
    } catch (err) {
      console.error("Gagal keluar sesi admin:", err);
      if (isMountedRef.current) {
        setSigningOut(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#EFE6D6] text-[#14301D] font-sans overflow-x-hidden">
      {/* Header Topbar Admin */}
      <header className="sticky top-0 z-30 bg-[#0C4A24] text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <MdnhLogo className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
            <div className="min-w-0">
              <span className="font-bold text-sm sm:text-lg block leading-tight truncate">
                Panel Admin MDNH
              </span>
              <span className="text-[11px] text-[#A8D13F] block truncate">
                {session?.user?.email || "Pengurus Madrasah"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onBackToWeb}
              className="px-3 sm:px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold transition active:scale-95 cursor-pointer"
            >
              <span className="sm:hidden">Web Publik ↗</span>
              <span className="hidden sm:inline">Lihat Web Publik ↗</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="px-3.5 sm:px-4 py-2 rounded-full bg-[#F2B632] text-[#14301D] text-xs sm:text-sm font-bold hover:bg-[#F2B632]/90 transition active:scale-95 cursor-pointer disabled:opacity-60"
            >
              {signingOut ? "..." : "Keluar"}
            </button>
          </div>
        </div>
      </header>

      {/* Layout Konten */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8">
        {/* Sidebar Navigasi (Tab Horizontal di Mobile, Sidebar Vertikal di Desktop) */}
        <aside className="lg:col-span-3 space-y-4">
          <nav
            aria-label="Menu Pengurus"
            className="bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-4 border border-[#0C4A24]/15 shadow-sm"
          >
            <p className="hidden lg:block px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#14301D]/55 mb-1">
              Menu Pengurus
            </p>
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-1.5">
              {ADMIN_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full text-center lg:text-left px-2.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-semibold transition active:scale-95 cursor-pointer leading-snug ${
                      isActive
                        ? "bg-[#0C4A24] text-[#F2B632] shadow-sm"
                        : "text-[#14301D] hover:bg-[#F7F1E6]"
                    }`}
                  >
                    <span className="lg:hidden">{tab.shortLabel}</span>
                    <span className="hidden lg:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Kartu Informasi Pengelolaan (Desktop) */}
          <div className="hidden lg:block bg-[#F7F1E6] rounded-3xl p-5 border border-[#0C4A24]/15 text-xs text-[#14301D]/80 space-y-2 leading-relaxed">
            <p className="font-bold text-[#0C4A24]">Informasi Pengelolaan</p>
            <p>
              Teks utama Beranda, <strong>Tentang Kami</strong>,{" "}
              <strong>5 Program Kelas</strong>, dan <strong>Kontak</strong>{" "}
              dikunci tetap di website publik. Pengurus dapat mengganti{" "}
              <strong>Gambar Slider Beranda</strong> dan menerbitkan{" "}
              <strong>Artikel</strong>.
            </p>
          </div>
        </aside>

        {/* Area Utama */}
        <main className="lg:col-span-9 min-w-0">
          {/* TAB 1: DASHBOARD (RINGKASAN SAJA) */}
          {activeTab === "dashboard" && (
            <div className="space-y-5 sm:space-y-6">
              {statsError && (
                <div
                  role="alert"
                  className="p-3.5 sm:p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center justify-between gap-3"
                >
                  <span>{statsError}</span>
                  <button
                    type="button"
                    onClick={loadDashboardSummary}
                    className="px-3 py-1.5 rounded-full bg-red-600 text-white text-xs font-bold shrink-0 cursor-pointer"
                  >
                    Muat Ulang
                  </button>
                </div>
              )}

              {/* Banner Sambutan */}
              <div className="bg-[#0C4A24] text-white rounded-3xl p-5 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
                <div className="space-y-2 max-w-xl">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[#A8D13F] text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                    Selamat Datang, Pengurus
                  </span>
                  <h1 className="text-xl sm:text-3xl font-bold leading-snug">
                    Dashboard Madrasah Diniyah Nur Hidayah
                  </h1>
                  <p className="text-xs sm:text-sm text-[#EFE6D6]/85 leading-relaxed">
                    Kelola foto dokumentasi slider pada beranda dan terbitkan
                    artikel kegiatan mengaji terbaru.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTabChange("slider")}
                    className="w-full sm:w-auto px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm transition active:scale-95 cursor-pointer text-center"
                  >
                    Ganti Gambar Slider
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange("artikel")}
                    className="w-full sm:w-auto px-5 py-3 rounded-full bg-[#F2B632] text-[#14301D] font-bold text-xs sm:text-sm shadow-md hover:bg-[#F2B632]/90 transition active:scale-95 cursor-pointer text-center"
                  >
                    + Tulis Artikel
                  </button>
                </div>
              </div>

              {/* Kartu Ringkasan */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0C4A24]/15 shadow-sm flex sm:block items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#14301D]/65">
                      Gambar Slider Beranda
                    </p>
                    <p className="text-[11px] text-[#14301D]/60 mt-0.5 sm:hidden">
                      Foto tampil bergantian di beranda
                    </p>
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="text-2xl sm:text-3xl font-bold text-[#0C4A24] sm:mt-1">
                      {loadingStats ? "..." : stats.slides}
                    </p>
                    <p className="hidden sm:block text-[11px] text-[#14301D]/60 mt-1">
                      Foto tampil bergantian di beranda
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0C4A24]/15 shadow-sm flex sm:block items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#14301D]/65">
                      Total Artikel Terbit
                    </p>
                    <p className="text-[11px] text-[#14301D]/60 mt-0.5 sm:hidden">
                      Tampil otomatis di halaman publik
                    </p>
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="text-2xl sm:text-3xl font-bold text-[#0C4A24] sm:mt-1">
                      {loadingStats ? "..." : stats.articles}
                    </p>
                    <p className="hidden sm:block text-[11px] text-[#14301D]/60 mt-1">
                      Tampil otomatis di halaman publik
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#0C4A24]/15 shadow-sm flex sm:block items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#14301D]/65">
                      Program Kelas Aktif
                    </p>
                    <p className="text-[11px] text-[#14301D]/60 mt-0.5 sm:hidden">
                      Athfal, Tamhidi, Muntadhi, Mumtaz, Dewasa
                    </p>
                  </div>
                  <div className="text-right sm:text-left">
                    <p className="text-2xl sm:text-3xl font-bold text-[#0C4A24] sm:mt-1">
                      5
                    </p>
                    <p className="hidden sm:block text-[11px] text-[#14301D]/60 mt-1">
                      Athfal, Tamhidi, Muntadhi, Mumtaz, Dewasa
                    </p>
                  </div>
                </div>
              </div>

              {/* Daftar Artikel Terbaru */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#0C4A24]/15 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0C4A24]/10 pb-3">
                  <h2 className="font-bold text-base sm:text-lg text-[#0C4A24]">
                    Artikel Terbaru di Website
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleTabChange("artikel")}
                    className="text-xs font-bold text-[#0C4A24] hover:underline cursor-pointer py-1"
                  >
                    Kelola Semua Artikel →
                  </button>
                </div>

                {loadingStats ? (
                  <p className="text-xs sm:text-sm text-[#14301D]/70 py-2">
                    Memuat data artikel...
                  </p>
                ) : latestArticles.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#14301D]/70 py-4">
                    Belum ada artikel yang diterbitkan dari admin. Klik{" "}
                    <strong>+ Tulis Artikel</strong> untuk memulai.
                  </p>
                ) : (
                  <div className="divide-y divide-[#0C4A24]/10">
                    {latestArticles.map((art) => (
                      <div
                        key={art.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3"
                      >
                        <div className="min-w-0">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#A8D13F]/35 text-[#14301D] text-[11px] font-bold mr-2 align-middle">
                            {art.pilar || "Sahabat Ngaji"}
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-[#0C4A24] align-middle">
                            {art.title}
                          </span>
                        </div>
                        <span className="text-[11px] sm:text-xs text-[#14301D]/60 shrink-0">
                          {art.author || "Tim Pengajar MDNH"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: GAMBAR SLIDER BERANDA */}
          {activeTab === "slider" && (
            <AdminSlider onDataChanged={loadDashboardSummary} />
          )}

          {/* TAB 3: KELOLA ARTIKEL */}
          {activeTab === "artikel" && (
            <AdminArtikel onDataChanged={loadDashboardSummary} />
          )}

          {/* Kartu Informasi Pengelolaan (Mobile & Tablet) */}
          <div className="lg:hidden mt-6 bg-[#F7F1E6] rounded-2xl p-4 sm:p-5 border border-[#0C4A24]/15 text-xs text-[#14301D]/80 space-y-1.5 leading-relaxed">
            <p className="font-bold text-[#0C4A24]">Informasi Pengelolaan</p>
            <p>
              Teks utama Beranda, <strong>Tentang Kami</strong>,{" "}
              <strong>5 Program Kelas</strong>, dan <strong>Kontak</strong>{" "}
              dikunci tetap di website publik. Pengurus dapat mengganti{" "}
              <strong>Gambar Slider Beranda</strong> dan menerbitkan{" "}
              <strong>Artikel</strong>.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
