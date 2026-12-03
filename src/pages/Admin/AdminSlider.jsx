import React, { useState, useEffect, useCallback, useRef } from "react";
import { supabase } from "../../supabaseClient";

const EMPTY_SLIDE = {
  badge: "",
  title: "",
  description: "",
  image_url: "",
  sort_order: 1,
};

const MAX_IMAGE_SIZE_MB = 5;

export default function AdminSlider({ onDataChanged }) {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SLIDE);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [previewBroken, setPreviewBroken] = useState(false);
  const [brokenThumbs, setBrokenThumbs] = useState({});

  const fileInputRef = useRef(null);
  const formTopRef = useRef(null);

  const fetchSlides = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("hero_slides")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("id", { ascending: true });

      if (error) throw error;
      const list = data || [];
      setSlides(list);
      setBrokenThumbs({});

      setForm((prev) =>
        editingId
          ? prev
          : {
              ...prev,
              sort_order: list.length + 1,
            },
      );
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal memuat daftar gambar slider dari database.",
      });
    } finally {
      setLoading(false);
    }
  }, [editingId]);

  useEffect(() => {
    fetchSlides();
  }, [fetchSlides]);

  useEffect(() => {
    if (!feedback.text) return;
    const timer = setTimeout(() => {
      setFeedback({ type: "", text: "" });
    }, 4500);
    return () => clearTimeout(timer);
  }, [feedback]);

  const resetFormState = (nextOrder = slides.length + 1) => {
    setEditingId(null);
    setPreviewBroken(false);
    setForm({
      ...EMPTY_SLIDE,
      sort_order: nextOrder,
    });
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
        text: "Format file tidak didukung. Pilih file foto (JPG, PNG, atau WebP).",
      });
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setFeedback({
        type: "error",
        text: `Ukuran foto maksimal ${MAX_IMAGE_SIZE_MB} MB agar slider beranda ringan dimuat di ponsel.`,
      });
      e.target.value = "";
      return;
    }

    setUploading(true);
    try {
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const fileName = `slider-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("mdnh-media")
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("mdnh-media")
        .getPublicUrl(fileName);

      if (urlData?.publicUrl) {
        setPreviewBroken(false);
        setForm((prev) => ({ ...prev, image_url: urlData.publicUrl }));
        setFeedback({
          type: "success",
          text: "Gambar baru berhasil diunggah.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Gagal mengunggah gambar ke Storage Supabase. Pastikan bucket 'mdnh-media' tersedia atau masukkan URL foto secara manual.",
      });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || uploading) return;

    const cleanImageUrl = form.image_url.trim();
    if (!cleanImageUrl) {
      setFeedback({
        type: "error",
        text: "Silakan unggah foto atau isi URL gambar terlebih dahulu.",
      });
      return;
    }

    setSaving(true);
    try {
      const parsedOrder = parseInt(form.sort_order, 10);
      const payload = {
        badge: form.badge.trim() || "Dokumentasi Belajar",
        title: form.title.trim() || "Kegiatan Mengaji MDNH",
        description: form.description.trim(),
        image_url: cleanImageUrl,
        sort_order:
          Number.isFinite(parsedOrder) && parsedOrder > 0
            ? parsedOrder
            : slides.length + 1,
      };

      if (editingId) {
        const { error } = await supabase
          .from("hero_slides")
          .update(payload)
          .eq("id", editingId);
        if (error) throw error;
        setFeedback({
          type: "success",
          text: "Gambar slider beranda berhasil diperbarui.",
        });
      } else {
        const { error } = await supabase.from("hero_slides").insert([payload]);
        if (error) throw error;
        setFeedback({
          type: "success",
          text: "Gambar baru berhasil ditambahkan ke slider beranda.",
        });
      }

      resetFormState(slides.length + (editingId ? 1 : 2));
      await fetchSlides();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal menyimpan gambar slider.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (slide) => {
    setEditingId(slide.id);
    setPreviewBroken(false);
    setForm({
      badge: slide.badge || "",
      title: slide.title || "",
      description: slide.description || "",
      image_url: slide.image_url || "",
      sort_order: slide.sort_order || 1,
    });

    if (formTopRef.current) {
      formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleDelete = async (id, title) => {
    if (deletingId) return;
    if (
      !window.confirm(
        `Hapus foto "${title || "Slide ini"}" dari slider beranda?`,
      )
    ) {
      return;
    }

    setDeletingId(id);
    try {
      const { error } = await supabase
        .from("hero_slides")
        .delete()
        .eq("id", id);
      if (error) throw error;

      if (editingId === id) {
        resetFormState(Math.max(1, slides.length));
      }

      setFeedback({
        type: "success",
        text: "Foto slider berhasil dihapus.",
      });
      await fetchSlides();
      if (onDataChanged) onDataChanged();
    } catch (err) {
      setFeedback({
        type: "error",
        text: err.message || "Gagal menghapus foto slider.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header Bagian */}
      <div ref={formTopRef} className="scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0C4A24]">
          Kelola Gambar Slider Beranda
        </h2>
        <p className="text-xs sm:text-sm text-[#14301D]/75 mt-1 leading-relaxed">
          Ganti, tambah, atau atur urutan foto latar belakang yang berganti
          otomatis di halaman <strong>Beranda</strong> website utama.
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

      {/* Form Tambah / Ganti Gambar Slider */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-4 sm:p-8 border border-[#0C4A24]/15 shadow-sm space-y-4 sm:space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0C4A24]/10 pb-3.5 sm:pb-4">
          <h3 className="font-bold text-base sm:text-lg text-[#0C4A24]">
            {editingId
              ? "Ganti / Edit Gambar Slider"
              : "Tambah Gambar Slider Baru"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => resetFormState()}
              className="px-3 py-1.5 rounded-full bg-red-50 text-xs font-semibold text-red-600 hover:bg-red-100 transition cursor-pointer"
            >
              ✕ Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-start">
          {/* Kolom Input */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Pilih File Foto Baru (Maks. {MAX_IMAGE_SIZE_MB} MB)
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
                <p className="text-[11px] text-[#0C4A24] mt-1.5 font-semibold animate-pulse">
                  Sedang mengunggah gambar ke server...
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Path / URL Gambar
              </label>
              <input
                type="text"
                required
                placeholder="/foto1.png atau https://..."
                value={form.image_url}
                onChange={(e) => {
                  setPreviewBroken(false);
                  setForm({ ...form, image_url: e.target.value });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                  Label Kategori (Pojok Kiri Bawah)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Semangat Santri"
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                  Urutan Tampil
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.sort_order}
                  onChange={(e) =>
                    setForm({ ...form, sort_order: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Judul Singkat Foto
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Apresiasi & Motivasi Belajar Harian"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-[#0C4A24] mb-1.5">
                Keterangan Saat Foto Diperbesar
              </label>
              <input
                type="text"
                placeholder="Deskripsi singkat suasana kegiatan..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F1E6] border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
              />
            </div>
          </div>

          {/* Kolom Pratinjau Gambar */}
          <div className="space-y-2">
            <span className="block text-xs sm:text-sm font-semibold text-[#0C4A24]">
              Pratinjau Tampilan di Beranda
            </span>
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#14301D] border border-[#0C4A24]/20 flex items-center justify-center">
              {form.image_url && !previewBroken ? (
                <>
                  <img
                    src={form.image_url}
                    alt="Pratinjau Slider"
                    onError={() => setPreviewBroken(true)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#072E16]/80 via-[#0C4A24]/35 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex">
                    <span className="inline-block max-w-full truncate px-3 py-1 rounded-full bg-black/65 text-white text-[11px] sm:text-xs backdrop-blur-sm">
                      <strong className="text-[#F2B632]">
                        {form.badge || "Kategori"}:
                      </strong>{" "}
                      {form.title || "Judul Foto"}
                    </span>
                  </div>
                </>
              ) : (
                <p className="text-xs text-white/70 px-5 text-center leading-relaxed">
                  {previewBroken
                    ? "Gambar tidak dapat dimuat dari URL tersebut. Periksa kembali link atau unggah file foto baru."
                    : "Pratinjau foto akan muncul di sini setelah gambar diunggah atau URL diisi."}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          {editingId && (
            <button
              type="button"
              onClick={() => resetFormState()}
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
                ? "Simpan Perubahan Gambar"
                : "+ Tambahkan ke Slider Beranda"}
          </button>
        </div>
      </form>

      {/* Daftar Gambar Slider Aktif */}
      <div className="space-y-4">
        <h3 className="font-bold text-base sm:text-lg text-[#0C4A24]">
          Daftar Gambar Slider Aktif ({slides.length})
        </h3>

        {loading ? (
          <div className="bg-white rounded-2xl p-6 text-center text-sm text-[#14301D]/70 border border-[#0C4A24]/10">
            Memuat daftar gambar slider...
          </div>
        ) : slides.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-sm text-[#14301D]/70 border border-[#0C4A24]/10">
            Belum ada data gambar slider di database. Tambahkan foto pertama
            melalui formulir di atas.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {slides.map((slide) => {
              const isEditingThis = editingId === slide.id;
              const isDeletingThis = deletingId === slide.id;
              const isBroken = brokenThumbs[slide.id];

              return (
                <div
                  key={slide.id}
                  className={`bg-white rounded-2xl overflow-hidden border shadow-sm flex flex-col justify-between transition ${
                    isEditingThis
                      ? "border-[#F2B632] ring-2 ring-[#F2B632]/40"
                      : "border-[#0C4A24]/15"
                  }`}
                >
                  <div>
                    <div className="relative h-40 sm:h-44 bg-[#14301D] flex items-center justify-center">
                      {!isBroken && slide.image_url ? (
                        <img
                          src={slide.image_url}
                          alt={slide.title}
                          onError={() =>
                            setBrokenThumbs((prev) => ({
                              ...prev,
                              [slide.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-xs text-white/65 px-4 text-center">
                          Foto tidak ditemukan
                        </span>
                      )}
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0C4A24]/90 text-[#F2B632] text-[11px] font-bold shadow-sm">
                        Slide #{slide.sort_order}
                      </span>
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0C4A24]">
                        {slide.badge || "Dokumentasi"}
                      </span>
                      <h4 className="font-bold text-sm text-[#14301D] mt-0.5 line-clamp-2">
                        {slide.title}
                      </h4>
                      {slide.description && (
                        <p className="text-xs text-[#14301D]/75 mt-1 line-clamp-2 leading-relaxed">
                          {slide.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 border-t border-[#0C4A24]/10 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(slide)}
                      disabled={isDeletingThis}
                      className="flex-1 sm:flex-initial px-4 py-2 rounded-full bg-[#F2B632]/25 text-[#14301D] text-xs font-bold hover:bg-[#F2B632] transition cursor-pointer text-center"
                    >
                      Ganti / Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(slide.id, slide.title)}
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
