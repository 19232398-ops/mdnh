import React, { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "../../supabaseClient";

const EMPTY_ARTICLE = {
  pilar: "Sahabat Ngaji",
  title: "",
  excerpt: "",
  content: "",
  image_url: "/foto1.png",
  author: "Tim Pengajar MDNH",
  read_time: "3 menit baca",
  recommended_class: "Pendaftaran Kelas Athfal",
};

const PROGRAM_CTA_OPTIONS = [
  "Pendaftaran Kelas Athfal",
  "Pendaftaran Kelas Tamhidi",
  "Pendaftaran Kelas Muntadhi",
  "Pendaftaran Kelas Mumtaz",
  "Pendaftaran Kelas Tahsin Dewasa",
];

const PILAR_OPTIONS = ["Sahabat Ngaji", "Fiqih Harian", "Bahasa"];
const MAX_IMAGE_SIZE_MB = 5;

function estimateReadTime(text) {
  const words = (text || "").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} menit baca`;
}

export default function AdminArtikel({ onDataChanged }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_ARTICLE);
  const [filterPilar, setFilterPilar] = useState("semua");
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [previewBroken, setPreviewBroken] = useState(false);

  const fileInputRef = useRef(null);
  const formTopRef = useRef(null);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("articles")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal memuat daftar artikel dari database.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // Bersihkan timer notifikasi otomatis agar tidak memory leak
  useEffect(() => {
    if (!feedback.text) return;
    const timer = setTimeout(() => {
      setFeedback({ type: "", text: "" });
    }, 4500);
    return () => clearTimeout(timer);
  }, [feedback]);

  const resetFormState = () => {
    setForm(EMPTY_ARTICLE);
    setEditingId(null);
    setPreviewBroken(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFeedback({
        type: "error",
        text: "Format file tidak didukung. Pilih file gambar (JPG, PNG, atau WebP).",
      });
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setFeedback({
        type: "error",
        text: `Ukuran foto maksimal ${MAX_IMAGE_SIZE_MB} MB agar halaman cepat dimuat di ponsel.`,
      });
      e.target.value = "";
      return;
    }

    setUploading(true);
    try {
      const fileExt = (file.name.split(".").pop() || "jpg").toLowerCase();
      const fileName = `artikel-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("mdnh-media")
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("mdnh-media")
        .getPublicUrl(fileName);

      if (publicUrlData?.publicUrl) {
        setPreviewBroken(false);
        setForm((prev) => ({ ...prev, image_url: publicUrlData.publicUrl }));
        setFeedback({
          type: "success",
          text: "Foto sampul artikel berhasil diunggah.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Gagal upload ke Storage Supabase. Pastikan bucket 'mdnh-media' sudah dibuat atau masukkan URL foto secara manual.",
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleContentChange = (value) => {
    setForm((prev) => ({
      ...prev,
      content: value,
      read_time: estimateReadTime(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || uploading) return;

    const cleanTitle = form.title.trim();
    const cleanExcerpt = form.excerpt.trim();
    const cleanContent = form.content.trim();

    if (!cleanTitle || !cleanExcerpt || !cleanContent) {
      setFeedback({
        type: "error",
        text: "Judul, ringkasan singkat, dan isi bacaan artikel wajib diisi.",
      });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        pilar: form.pilar || "Sahabat Ngaji",
        title: cleanTitle,
        excerpt: cleanExcerpt,
        content: cleanContent,
        image_url: form.image_url.trim() || "/foto1.png",
        author: form.author.trim() || "Tim Pengajar MDNH",
        read_time: form.read_time.trim() || estimateReadTime(cleanContent),
        recommended_class: form.recommended_class || "Pendaftaran Kelas Athfal",
      };

      if (editingId) {
        const { error } = await supabase
          .from("articles")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        setFeedback({
          type: "success",
          text: "Perubahan artikel berhasil disimpan.",
        });
      } else {
        const { error } = await supabase.from("articles").insert([payload]);
        if (error) throw error;
        setFeedback({
          type: "success",
          text: "Artikel baru berhasil diterbitkan ke website.",
        });
      }

      resetFormState();
      await fetchArticles();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal menyimpan artikel ke database.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (art) => {
    setEditingId(art.id);
    setPreviewBroken(false);
    setForm({
      pilar: art.pilar || "Sahabat Ngaji",
      title: art.title || "",
      excerpt: art.excerpt || "",
      content: art.content || "",
      image_url: art.image_url || "/foto1.png",
      author: art.author || "Tim Pengajar MDNH",
      read_time: art.read_time || estimateReadTime(art.content || ""),
      recommended_class: art.recommended_class || "Pendaftaran Kelas Athfal",
    });

    if (formTopRef.current) {
      formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleDelete = async (id, title) => {
    if (deletingId) return;
    if (!window.confirm(`Hapus artikel "${title}" secara permanen?`)) return;

    setDeletingId(id);
    try {
      const { error } = await supabase.from("articles").delete().eq("id", id);
      if (error) throw error;

      if (editingId === id) {
        resetFormState();
      }

      setFeedback({
        type: "success",
        text: "Artikel berhasil dihapus.",
      });
      await fetchArticles();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal menghapus artikel.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const visibleArticles =
    filterPilar === "semua"
      ? articles
      : articles.filter(
          (a) => (a.pilar || "").toLowerCase() === filterPilar.toLowerCase(),
        );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Bagian */}
      <div ref={formTopRef} className="scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0C4A24]">
          Kelola Artikel & Catatan Ngaji
        </h2>
        <p className="text-xs sm:text-sm text-[#14301D]/75 mt-1 leading-relaxed">
          Tulis cerita kegiatan santri, tips mengaji, atau kajian ringan.
          Artikel yang diterbitkan langsung tampil di bagian{" "}
          <strong>Artikel</strong> pada website utama.
        </p>
      </div>

      {/* Notifikasi Status */}
      {feedback.text && (
        <div
          role="status"
          className={`p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm font-medium border flex items-start justify-between gap-3 ${
            feedback.type === "error"
              ? "bg-red-50 border-red-200 text-red-700"
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback({ type: "", text: "" })}
            className="text-xs font-bold opacity-70 hover:opacity-100 cursor-pointer shrink-0"
            aria-label="Tutup notifikasi"
          >
            ✕
          </button>
        </div>
      )}

      {/* Form Tulis / Edit Artikel */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-4 sm:p-8 border border-[#0C4A24]/15 shadow-sm space-y-4 sm:space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0C4A24]/10 pb-3.5 sm:pb-4">
          <h3 className="font-bold text-base sm:text-lg text-[#0C4A24]">
            {editingId ? "Edit Artikel Terbit" : "Tulis Artikel Baru"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetFormState}
              className="px-3 py-1.5 rounded-full bg-red-50 text-xs font-semibold text-red-600 hover:bg-red-100 transition cursor-pointer"
            >
              ✕ Batal Edit
            </button>
          )}
        </div>

        {/* Baris 1: Kategori, Penulis, CTA Kelas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
              Kategori / Pilar
            </label>
            <select
              value={form.pilar}
              onChange={(e) => setForm({ ...form, pilar: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
            >
              {PILAR_OPTIONS.map((pilar) => (
                <option key={pilar} value={pilar}>
                  {pilar}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
              Penulis
            </label>
            <input
              type="text"
              placeholder="Contoh: Umi Pengajar MDNH"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
              Tombol Kelas Terkait (CTA)
            </label>
            <select
              value={form.recommended_class}
              onChange={(e) =>
                setForm({ ...form, recommended_class: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
            >
              {PROGRAM_CTA_OPTIONS.map((opt, idx) => (
                <option key={idx} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Baris 2: Judul Artikel */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
            Judul Artikel
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Tips Menjaga Semangat Anak Mengaji Setiap Sore"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
          />
        </div>

        {/* Baris 3: Upload Foto Sampul + Pratinjau */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F7F1E6]/70 border border-[#0C4A24]/15 space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Upload Foto Sampul (Maks. {MAX_IMAGE_SIZE_MB} MB)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="w-full text-xs text-[#14301D]/80 file:mr-3 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#0C4A24] file:text-white hover:file:bg-[#0C4A24]/90 cursor-pointer"
              />
              {uploading && (
                <p className="text-[11px] font-semibold text-[#0C4A24] mt-1.5 animate-pulse">
                  Sedang mengunggah foto ke server...
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Atau Path / URL Gambar
              </label>
              <input
                type="text"
                placeholder="/foto1.png atau https://..."
                value={form.image_url}
                onChange={(e) => {
                  setPreviewBroken(false);
                  setForm({ ...form, image_url: e.target.value });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
              />
            </div>
          </div>

          {/* Pratinjau Gambar Sampul */}
          {form.image_url && (
            <div className="flex items-center gap-3 pt-1">
              <div className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden bg-[#14301D] border border-[#0C4A24]/20 shrink-0 flex items-center justify-center">
                {!previewBroken ? (
                  <img
                    src={form.image_url}
                    alt="Pratinjau sampul"
                    onError={() => setPreviewBroken(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[10px] text-white/70 text-center px-1">
                    Gambar tidak ditemukan
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#14301D]/70 min-w-0">
                <p className="font-semibold text-[#0C4A24]">
                  Pratinjau Sampul Artikel
                </p>
                <p className="truncate">{form.image_url}</p>
              </div>
            </div>
          )}
        </div>

        {/* Baris 4: Ringkasan Singkat */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
            Ringkasan Singkat (Tampil di Kartu Depan)
          </label>
          <textarea
            rows={2}
            required
            placeholder="Tulis 1–2 kalimat ringkasan artikel..."
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
          />
        </div>

        {/* Baris 5: Isi Bacaan Lengkap */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1 mb-1.5">
            <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24]">
              Isi Bacaan Lengkap
            </label>
            <span className="text-[11px] text-[#14301D]/65">
              Pisahkan antar-paragraf dengan baris kosong • Estimasi:{" "}
              <strong>{form.read_time}</strong>
            </span>
          </div>
          <textarea
            rows={6}
            required
            placeholder="Tulis isi artikel lengkap di sini..."
            value={form.content}
            onChange={(e) => handleContentChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm leading-relaxed"
          />
        </div>

        {/* Tombol Simpan / Terbitkan */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          {editingId && (
            <button
              type="button"
              onClick={resetFormState}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#0C4A24]/25 text-[#0C4A24] font-semibold text-sm hover:bg-[#F7F1E6] transition cursor-pointer"
            >
              Batal
            </button>
          )}
          <button
            type="submit"
            disabled={saving || uploading}
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#0C4A24] text-[#F2B632] font-bold text-sm shadow-sm hover:bg-[#0C4A24]/90 transition cursor-pointer disabled:opacity-60"
          >
            {saving
              ? "Menyimpan..."
              : editingId
                ? "Simpan Perubahan Artikel"
                : "+ Terbitkan Artikel"}
          </button>
        </div>
      </form>

      {/* Daftar Artikel Terbit */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="font-bold text-base sm:text-lg text-[#0C4A24]">
            Daftar Artikel Terbit ({articles.length})
          </h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {["semua", ...PILAR_OPTIONS].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFilterPilar(p)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer transition ${
                  filterPilar === p
                    ? "bg-[#0C4A24] text-white shadow-sm"
                    : "bg-white text-[#14301D] border border-[#0C4A24]/15 hover:border-[#0C4A24]"
                }`}
              >
                {p === "semua" ? "Semua" : p}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-6 text-center text-sm text-[#14301D]/70 border border-[#0C4A24]/10">
            Memuat daftar artikel...
          </div>
        ) : visibleArticles.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-sm text-[#14301D]/70 border border-[#0C4A24]/10">
            Belum ada artikel pada kategori ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visibleArticles.map((art) => {
              const isEditingThis = editingId === art.id;
              const isDeletingThis = deletingId === art.id;

              return (
                <div
                  key={art.id}
                  className={`bg-white rounded-2xl overflow-hidden border shadow-sm flex flex-col justify-between transition ${
                    isEditingThis
                      ? "border-[#F2B632] ring-2 ring-[#F2B632]/40"
                      : "border-[#0C4A24]/15"
                  }`}
                >
                  <div>
                    <div className="relative h-40 sm:h-44 bg-[#14301D]">
                      <img
                        src={art.image_url || "/foto1.png"}
                        alt={art.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#A8D13F] text-[#14301D] text-xs font-bold shadow-sm">
                        {art.pilar || "Sahabat Ngaji"}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5">
                      <p className="text-[11px] text-[#14301D]/65 mb-1">
                        {art.author || "Tim Pengajar MDNH"} •{" "}
                        {art.read_time || "3 menit baca"}
                      </p>
                      <h4 className="font-bold text-base text-[#0C4A24] line-clamp-2 leading-snug">
                        {art.title}
                      </h4>
                      <p className="text-xs text-[#14301D]/80 mt-2 line-clamp-2 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[#0C4A24]/10 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(art)}
                      disabled={isDeletingThis}
                      className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-[#F2B632]/25 text-[#14301D] text-xs font-bold hover:bg-[#F2B632] transition cursor-pointer text-center"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(art.id, art.title)}
                      disabled={isDeletingThis}
                      className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-red-50 text-red-700 text-xs font-bold hover:bg-red-600 hover:text-white transition cursor-pointer text-center disabled:opacity-50"
                    >
                      {isDeletingThis ? "Menghapus..." : "Hapus"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
