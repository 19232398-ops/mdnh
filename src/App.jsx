import React, { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "./supabaseClient";
import MdnhLogo from "./components/MdnhLogo";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";

const SITE_CONTENT = {
  brand_name: "Madrasah Diniyah Nur Hidayah",
  brand_short: "MDNH",
  foundation_name: "Madrasah Diniyah Nur Hidayah Depok",
  hero_badge: "MADRASAH DINIYAH NUR HIDAYAH",
  hero_title: "Semua Bisa Belajar Agama.",
  hero_subtitle:
    "Mendalami agama, menguasai bahasa, untuk semua usia. Ruang belajar harian yang ramah, sabar, dan bersama Abi, Umi, dan Kakak-kakak.",
  hero_quote:
    "Belum lancar? Tidak apa-apa. Semua boleh mulai dari awal tanpa rasa malu.",
  about_title: "Mengenal Madrasah Diniyah Nur Hidayah",
  about_description:
    "Berjalan sejak 2023 di Cimanggis, Depok, MDNH hadir sebagai pilar ilmu di bawah ekosistem Madrasah Diniyah Nur Hidayah Depok. Kami membuka kelas harian bagi anak-anak maupun ibu dan orang dewasa yang ingin memperdalam bacaan Al-Qur’an dari nol.",
  vision_text:
    "Menjadi rumah belajar agama dan bahasa yang ramah untuk semua usia, berjalan mandiri dan berkelanjutan dengan sistem yang amanah, serta menjadi tempat siapa pun bisa mulai belajar dari nol tanpa rasa malu.",
  mission_1_title: "Mengajar Setiap Hari",
  mission_1_desc:
    "Menyelenggarakan kelas harian terstruktur: tahsin, tahfidz, murajaah, dan fiqih ibadah.",
  mission_2_title: "Merangkul Semua Usia",
  mission_2_desc:
    "Menyediakan kelas anak dan kelas dewasa dengan suasana aman dan tanpa penghakiman.",
  mission_3_title: "Membekali Bahasa",
  mission_3_desc:
    "Mengajarkan bahasa Arab dan Inggris agar santri dekat dengan teks Islam dan dunia.",
  mission_4_title: "Menjaga Amanah",
  mission_4_desc:
    "Mengelola keuangan dan ihsan secara transparan, serta menunaikan hak pengajar tepat waktu.",
  value_1_title: "Amanah",
  value_1_desc:
    "Menjaga kepercayaan wali santri, waktu belajar, pengelolaan ihsan, dan hak para pengajar.",
  value_2_title: "Ketulusan",
  value_2_desc:
    "Mengabdi dengan niat tulus dan kesabaran untuk menghadirkan manfaat pendidikan bagi warga.",
  value_3_title: "Ramah Tanpa Menghakimi",
  value_3_desc:
    "Siapa pun boleh mulai dari nol di usia berapa pun tanpa merasa minder atau tertinggal.",
  value_4_title: "Istiqamah",
  value_4_desc:
    "Hadir konsisten setiap hari menjaga ritme mengaji, murajaah, dan mutu pembinaan.",
  contact_address:
    "Gedung Al Azhar Yayasan Nur Hidayah Depok, Jl. Bukit Pasir RT 01 RW 12, Kel. Pasir Gunung Selatan, Kec. Cimanggis, Depok",
  contact_whatsapp_display: "0852-8248-4026",
  contact_whatsapp_number: "6285282484026",
  contact_email: "madrasah.nhd@gmail.com",
  contact_instagram: "@mdnh.official",
  contact_instagram_url:
    "https://www.instagram.com/mdnh.official?cnvx=emg2a2Z0bngzOTR1",
  contact_maps_embed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d827.2306003707675!2d106.84151660139227!3d-6.339953811933061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ed004524f19d%3A0x575e634f79680d33!2sGedung%20Al%20Azhar%20Yayasan%20Nur%20Hidayah%20Depok!5e0!3m2!1sid!2sid!4v1796110994915!5m2!1sid!2sid",
  contact_maps_link:
    "https://www.google.com/maps/search/?api=1&query=Gedung+Al+Azhar+Yayasan+Nur+Hidayah+Depok",
};

const DEFAULT_HERO_SLIDES = [
  {
    id: 1,
    image_url: "/foto1.png",
    badge: "Dokumentasi Belajar",
    title: "Bimbingan Mengaji Harian di Kelas",
    description:
      "Pendampingan langsung secara akrab dan sabar di ruang belajar MDNH Depok.",
  },
  {
    id: 2,
    image_url: "/foto2.png",
    badge: "Abi & Umi Pengajar",
    title: "Suasana Belajar Ramah Tanpa Menghakimi",
    description:
      "Santri didampingi oleh Abi dan Umi pengajar dengan penuh kasih sayang.",
  },
  {
    id: 3,
    image_url: "/foto3.png",
    badge: "Semangat Santri",
    title: "Apresiasi & Motivasi Belajar Harian",
    description:
      "Membangun semangat mengaji, adab, dan kecintaan pada Al-Qur’an sejak dini.",
  },
  {
    id: 4,
    image_url: "/foto4.JPG",
    badge: "Resmi & Amanah",
    title: "Grand Opening Madrasah Diniyah Nur Hidayah",
    description:
      "Peresmian pilar pendidikan di bawah naungan Yayasan Nur Hidayah Depok.",
  },
  {
    id: 5,
    image_url: "/foto5.png",
    badge: "Rapat & Koordinasi",
    title: "Musyawarah & Pembinaan Pengajar MDNH",
    description:
      "Koordinasi rutin Abi dan Umi pengurus untuk menjaga mutu pembelajaran dan amanah madrasah.",
  },
  {
    id: 6,
    image_url: "/foto6.png",
    badge: "Bimbingan Iqro Anak",
    title: "Pendampingan Baca Iqro & Al-Qur’an Anak",
    description:
      "Umi pengajar membimbing santri anak secara telaten, akrab, dan penuh kesabaran.",
  },
  {
    id: 7,
    image_url: "/foto7.png",
    badge: "Kelas Tahsin Dewasa",
    title: "Belajar Mengaji dari Nol untuk Ibu & Dewasa",
    description:
      "Suasana belajar Iqro yang tenang dan nyaman bagi para ibu serta peserta dewasa.",
  },
];

const PROGRAMS_LIST = [
  {
    id: 1,
    category: "sore",
    tag: "Kelas Sore • Tingkat 1",
    title: "Kelas Athfal",
    description:
      "Materi: Tahsin, Fiqih, dan Bahasa. Pembinaan dasar membaca Al-Qur’an, praktik ibadah harian, serta pengenalan kosakata bahasa.",
    schedule: "Senin – Jum’at • 16.00 – 17.00",
  },
  {
    id: 2,
    category: "sore",
    tag: "Kelas Sore • Tingkat 2",
    title: "Kelas Tamhidi",
    description:
      "Materi: Tahsin, Fiqih, dan Bahasa. Penguatan kelancaran bacaan Al-Qur’an, tata cara shalat & doa harian, serta pembiasaan bahasa.",
    schedule: "Senin – Jum’at • 16.00 – 17.00",
  },
  {
    id: 3,
    category: "sore",
    tag: "Kelas Sore • Tingkat 3",
    title: "Kelas Mubtadhi",
    description:
      "Materi: Tahsin, Fiqih, dan Bahasa. Pendalaman tajwid Al-Qur’an, praktik fiqih ibadah sehari-hari, serta percakapan dasar bahasa.",
    schedule: "Senin – Jum’at • 16.00 – 17.00",
  },
  {
    id: 4,
    category: "malam",
    tag: "Kelas Malam • Lanjutan",
    title: "Kelas Mutamayaiz",
    description:
      "Materi: Tahsin, Fiqih, dan Sejarah. Pembinaan lanjutan bacaan Al-Qur’an, pendalaman fiqih ibadah, serta sejarah peradaban Islam.",
    schedule: "Senin – Rabu • 18.30 – 20.00",
  },
  {
    id: 5,
    category: "dewasa",
    tag: "Kelas Ibu & Dewasa",
    title: "Kelas Tahsin Dewasa",
    description:
      "Materi: Iqro & Al-Qur’an. Ruang belajar khusus yang ramah dan sabar bagi Umi serta orang dewasa yang ingin belajar mengaji dari nol.",
    schedule: "Senin – Kamis • 16.00 – 17.00",
  },
];

const DEFAULT_ARTICLES = [
  {
    id: 1,
    pilar: "Sahabat Ngaji",
    title:
      "Belum Lancar Membaca Al-Qur’an di Usia Dewasa? Mulai dari Nol Bersama Umi",
    excerpt:
      "Stigma merasa terlambat sering membuat orang dewasa ragu belajar mengaji. Di kelas khusus Umi dan dewasa MDNH, semua mulai dari huruf hijaiyah dengan tenang.",
    content:
      "Banyak orang dewasa dan para ibu sebenarnya memiliki keinginan kuat untuk memperbaiki bacaan Al-Qur’an. Namun, rasa sungkan atau minder sering kali muncul ketika membayangkan harus belajar bersama anak-anak yang jauh lebih muda.\n\nDi Madrasah Diniyah Nur Hidayah (MDNH), kami menghadirkan Kelas Tahsin Dewasa khusus bagi Umi dan peserta dewasa setiap Senin hingga Kamis pukul 16.00 – 17.00 WIB. Suasana belajar dirancang akrab, sabar, dan tanpa penghakiman.\n\nSetiap peserta dibimbing bertahap mulai dari pengenalan huruf hijaiyah pada buku Iqro, perbaikan makhraj (tempat keluarnya huruf), hingga kelancaran membaca mushaf Al-Qur’an. Tidak ada kata terlambat untuk memulai langkah mendekat kepada Al-Qur’an.",
    image_url: "/foto2.png",
    author: "Umi Pengajar MDNH",
    read_time: "3 menit baca",
    recommended_class: "Pendaftaran Kelas Tahsin Dewasa",
  },
  {
    id: 2,
    pilar: "Fiqih Harian",
    title:
      "Mengapa Belajar Agama Perlu Hadir Setiap Hari, Bukan Sekali Sepekan?",
    excerpt:
      "Shalat lima waktu dan membaca Al-Qur’an adalah amalan harian. Pendampingan rutin membantu anak menjaga hafalan, bacaan, dan adab di rumah.",
    content:
      "Pelajaran agama di sekolah formal umumnya hanya berlangsung sekitar satu jam dalam sepekan. Padahal, ibadah seorang Muslim dijalankan setiap hari—mulai dari menjaga wudhu, menunaikan shalat lima waktu, berdoa, hingga berbakti kepada orang tua.\n\nMelalui pertemuan rutin Senin sampai Jum’at pada kelas Athfal, Tamhidi, dan Muntadhi, santri dibiasakan mengulang bacaan (murajaah) secara konsisten. Kebiasaan harian ini membuat hafalan surat pendek dan tata cara ibadah melekat alami tanpa membebani anak.\n\nSelain materi Tahsin dan Fiqih praktis, santri juga dibina adab keseharian sehingga ilmu yang dipelajari di madrasah langsung terlihat dalam perilaku mereka di rumah.",
    image_url: "/foto1.png",
    author: "Tim Kurikulum MDNH",
    read_time: "3 menit baca",
    recommended_class: "Pendaftaran Kelas Athfal",
  },
  {
    id: 3,
    pilar: "Bahasa",
    title: "Membekali Santri dengan Bahasa Arab dan Bahasa Inggris Sejak Dini",
    excerpt:
      "Mengenal kosakata bahasa Arab membantu santri memahami makna bacaan shalat dan Al-Qur’an, sementara bahasa Inggris membuka jendela wawasan dunia.",
    content:
      "Bahasa adalah kunci untuk memahami ilmu dan berkomunikasi dengan dunia luas. Di MDNH, pengenalan bahasa Arab dan bahasa Inggris diintegrasikan secara ringan ke dalam kegiatan belajar sore hari.\n\nSantri diajak mengenal kosakata benda di sekitar, sapaan harian, serta ungkapan sederhana yang mudah dipraktikkan. Dengan pendekatan yang menyenangkan, anak-anak tidak merasa sedang menghafal materi berat sepulang sekolah.\n\nBekal dua bahasa ini diharapkan menumbuhkan rasa percaya diri santri agar kelak mampu memahami teks-teks keislaman sekaligus siap menghadapi tantangan global dengan akhlak yang kokoh.",
    image_url: "/foto3.png",
    author: "Kakak Pengajar MDNH",
    read_time: "2 menit baca",
    recommended_class: "Pendaftaran Kelas Tamhidi",
  },
  {
    id: 4,
    pilar: "Sahabat Ngaji",
    title: "Mendampingi Anak Belajar Iqro dengan Sabar dan Penuh Kehangatan",
    excerpt:
      "Setiap anak memiliki kecepatan belajar yang berbeda. Bimbingan personal di kelompok kecil membantu santri mengenal huruf hijaiyah tanpa rasa tertekan.",
    content:
      "Masa kanak-kanak adalah waktu terbaik untuk menumbuhkan kecintaan terhadap Al-Qur’an. Namun, pendekatan yang terlalu kaku justru sering membuat anak cepat jenuh atau takut salah saat mengeja huruf hijaiyah.\n\nDi kelas sore MDNH, Umi dan kakak pengajar mendampingi santri secara langsung dalam kelompok kecil. Setiap anak menyimak dan melafalkan bacaan Iqro bergiliran dengan bimbingan lembut, sehingga pengajar dapat memastikan ketepatan harakat serta panjang-pendek bacaan.\n\nApresiasi sederhana dan suasana kelas yang hangat membuat anak-anak selalu menantikan waktu mengaji setiap sore bersama teman-temannya.",
    image_url: "/foto6.png",
    author: "Umi Pengajar MDNH",
    read_time: "3 menit baca",
    recommended_class: "Pendaftaran Kelas Athfal",
  },
  {
    id: 5,
    pilar: "Fiqih Harian",
    title: "Menjaga Amanah dan Mutu Pembelajaran Melalui Musyawarah Pengajar",
    excerpt:
      "Di balik kelas harian yang berjalan tertib, para Abi dan Umi rutin bermusyawarah mengevaluasi perkembangan bacaan serta adab setiap santri.",
    content:
      "Kepercayaan wali santri dan para muhsinin adalah amanah besar yang senantiasa dijaga oleh pengurus Madrasah Diniyah Nur Hidayah. Salah satu ikhtiar utamanya adalah mengadakan rapat koordinasi dan evaluasi rutin bersama seluruh Abi dan Umi pengajar.\n\nDalam pertemuan ini, tim pengajar membahas perkembangan capaian Iqro dan Al-Qur’an santri, keseragaman metode penyampaian materi fiqih ibadah, hingga pendampingan khusus bagi santri yang membutuhkan perhatian lebih.\n\nSinergi yang solid antar-pengajar memastikan setiap kelas berjalan terarah, nyaman, dan membawa manfaat nyata bagi akhlak santri di rumah maupun lingkungan sekitar.",
    image_url: "/foto5.png",
    author: "Pengurus & Pengajar MDNH",
    read_time: "3 menit baca",
    recommended_class: "Pendaftaran Kelas Muntadhi",
  },
  {
    id: 6,
    pilar: "Bahasa",
    title: "Mengenal Makhraj Huruf Arab Sejak Dasar di Kelas Tahsin Dewasa",
    excerpt:
      "Ketepatan melafalkan huruf hijaiyah menjadi kunci menjaga makna bacaan shalat dan Al-Qur’an. Di kelas dewasa, setiap huruf dilatih perlahan.",
    content:
      "Bahasa Arab memiliki kekhasan bunyi huruf (makharijul huruf) yang sangat menentukan arti sebuah kata. Perbedaan pelafalan antara huruf yang terdengar mirip dapat mengubah makna bacaan ketika menunaikan shalat maupun membaca Al-Qur’an.\n\nMelalui Kelas Tahsin Dewasa, para ibu dan peserta dewasa diajak melatih kembali pelafalan setiap huruf hijaiyah secara perlahan dari halaman awal Iqro. Pengajar memberikan contoh langsung dan menyimak satu per satu dengan sabar.\n\nDengan latihan rutin empat kali sepekan, lidah menjadi terbiasa melafalkan huruf Arab dengan fasih sehingga kekhusyukan ibadah harian pun semakin meningkat.",
    image_url: "/foto7.png",
    author: "Tim Pengajar MDNH",
    read_time: "3 menit baca",
    recommended_class: "Pendaftaran Kelas Tahsin Dewasa",
  },
];

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang-kami", label: "Tentang Kami" },
  { id: "program", label: "Program" },
  { id: "artikel", label: "Artikel" },
  { id: "kontak", label: "Kontak" },
];

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () =>
      window.location.hash === "#admin" ||
      window.location.pathname === "/admin",
  );
  const [session, setSession] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [heroGallery, setHeroGallery] = useState(DEFAULT_HERO_SLIDES);
  const [articlesList, setArticlesList] = useState(DEFAULT_ARTICLES);
  const [loading, setLoading] = useState(true);

  const [activeNav, setActiveNav] = useState("beranda");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [programFilter, setProgramFilter] = useState("semua");
  const [articleFilter, setArticleFilter] = useState("semua");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [brokenPhotos, setBrokenPhotos] = useState({});

  const [ihsanModalOpen, setIhsanModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    kategori: "Pendaftaran Kelas Athfal",
    catatan: "",
  });

  const touchStartXRef = useRef(null);

  // Cek sesi autentikasi & route hash
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data?.session || null);
        setAuthChecked(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (mounted) {
        setSession(currentSession);
      }
    });

    const handleHashChange = () => {
      setIsAdminRoute(
        window.location.hash === "#admin" ||
          window.location.pathname === "/admin",
      );
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      mounted = false;
      subscription.unsubscribe();
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Ambil Gambar Slider & Artikel Terbaru dari Supabase
  const fetchPublicDynamicData = useCallback(async () => {
    setLoading(true);
    try {
      const [slidesRes, articlesRes] = await Promise.all([
        supabase
          .from("hero_slides")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("id", { ascending: true }),
        supabase.from("articles").select("*").order("id", { ascending: false }),
      ]);

      if (!slidesRes.error && slidesRes.data && slidesRes.data.length > 0) {
        setHeroGallery(slidesRes.data);
        setActiveSlide(0);
        setBrokenPhotos({});
      } else {
        setHeroGallery(DEFAULT_HERO_SLIDES);
      }

      if (
        !articlesRes.error &&
        articlesRes.data &&
        articlesRes.data.length > 0
      ) {
        setArticlesList(articlesRes.data);
      } else {
        setArticlesList(DEFAULT_ARTICLES);
      }
    } catch (err) {
      console.error("Memuat konten bawaan:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPublicDynamicData();
  }, [fetchPublicDynamicData]);

  // Auto-play slider beranda dengan perlindungan panjang array
  useEffect(() => {
    const totalSlides = heroGallery.length;
    if (isAdminRoute || isPaused || selectedPhoto || totalSlides <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAdminRoute, isPaused, selectedPhoto, heroGallery.length]);

  // Scroll spy navigasi aktif
  useEffect(() => {
    if (isAdminRoute) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_ITEMS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isAdminRoute]);

  // Kunci scroll latar belakang & dukungan tombol Escape saat modal/menu mobile aktif
  useEffect(() => {
    const hasOverlayOpen = Boolean(
      selectedPhoto || ihsanModalOpen || selectedArticle || mobileMenuOpen,
    );

    if (hasOverlayOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
        setIhsanModalOpen(false);
        setSelectedArticle(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto, ihsanModalOpen, selectedArticle, mobileMenuOpen]);

  const handleHeroTouchStart = (e) => {
    if (e.touches && e.touches.length === 1) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleHeroTouchEnd = (e) => {
    if (touchStartXRef.current === null || heroGallery.length <= 1) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== "number") return;

    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        setActiveSlide((prev) => (prev + 1) % heroGallery.length);
      } else {
        setActiveSlide(
          (prev) => (prev - 1 + heroGallery.length) % heroGallery.length,
        );
      }
    }
  };

  const openAdminMode = () => {
    setMobileMenuOpen(false);
    window.location.hash = "admin";
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exitAdminMode = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setIsAdminRoute(false);
    fetchPublicDynamicData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // MODE ADMIN
  if (isAdminRoute) {
    if (!authChecked) {
      return (
        <div className="min-h-screen bg-[#EFE6D6] flex items-center justify-center p-4">
          <p className="text-sm font-semibold text-[#0C4A24]">
            Memeriksa sesi admin...
          </p>
        </div>
      );
    }

    if (!session) {
      return (
        <AdminLogin
          onLoginSuccess={(newSession) => setSession(newSession)}
          onBackToWeb={exitAdminMode}
        />
      );
    }

    return (
      <AdminDashboard
        session={session}
        onLogout={() => setSession(null)}
        onBackToWeb={exitAdminMode}
      />
    );
  }

  // MODE WEBSITE PUBLIK
  const baseWhatsappUrl = `https://wa.me/${SITE_CONTENT.contact_whatsapp_number}?text=${encodeURIComponent(
    "Assalamu'alaikum Abi/Umi pengurus MDNH, saya ingin bertanya informasi kelas harian di Madrasah Diniyah Nur Hidayah.",
  )}`;

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const namaClean = formData.nama.trim() || "Wali Santri";
    const catatanClean = formData.catatan.trim() || "-";
    const pesan = `Assalamu'alaikum Abi/Umi pengurus MDNH.%0A%0ASaya *${encodeURIComponent(
      namaClean,
    )}* ingin berkonsultasi mengenai:%0A• *Keperluan:* ${encodeURIComponent(
      formData.kategori,
    )}%0A• *Catatan:* ${encodeURIComponent(
      catatanClean,
    )}%0A%0AJazakumullahu khairan.`;

    window.open(
      `https://wa.me/${SITE_CONTENT.contact_whatsapp_number}?text=${pesan}`,
      "_blank",
      "noopener,noreferrer",
    );
    setIhsanModalOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#EFE6D6] text-[#14301D] font-sans flex flex-col items-center justify-center p-6">
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-20 h-20 rounded-full border-4 border-[#0C4A24]/20 border-t-[#0C4A24] animate-spin" />
          <div className="absolute">
            <MdnhLogo className="w-11 h-11" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-[#0C4A24] tracking-tight text-center">
          Memuat Halaman MDNH...
        </h2>
        <p className="text-sm text-[#14301D]/75 mt-1 text-center max-w-xs">
          Menyiapkan ruang belajar harian untuk Abi, Umi, dan ananda.
        </p>
      </div>
    );
  }

  const safeSlideIndex =
    heroGallery.length > 0 ? activeSlide % heroGallery.length : 0;
  const currentSlide = heroGallery[safeSlideIndex] || DEFAULT_HERO_SLIDES[0];

  const missions = [
    {
      num: "01",
      title: SITE_CONTENT.mission_1_title,
      desc: SITE_CONTENT.mission_1_desc,
    },
    {
      num: "02",
      title: SITE_CONTENT.mission_2_title,
      desc: SITE_CONTENT.mission_2_desc,
    },
    {
      num: "03",
      title: SITE_CONTENT.mission_3_title,
      desc: SITE_CONTENT.mission_3_desc,
    },
    {
      num: "04",
      title: SITE_CONTENT.mission_4_title,
      desc: SITE_CONTENT.mission_4_desc,
    },
  ];

  const coreValues = [
    { title: SITE_CONTENT.value_1_title, desc: SITE_CONTENT.value_1_desc },
    { title: SITE_CONTENT.value_2_title, desc: SITE_CONTENT.value_2_desc },
    { title: SITE_CONTENT.value_3_title, desc: SITE_CONTENT.value_3_desc },
    { title: SITE_CONTENT.value_4_title, desc: SITE_CONTENT.value_4_desc },
  ];

  const getBadgeStyle = (category) => {
    if (category === "malam") return "bg-[#F2B632] text-[#14301D]";
    if (category === "dewasa") return "bg-[#A8D13F] text-[#14301D]";
    return "bg-[#0C4A24] text-[#EFE6D6]";
  };

  const filteredPrograms =
    programFilter === "semua"
      ? PROGRAMS_LIST
      : PROGRAMS_LIST.filter((p) => p.category === programFilter);

  const filteredArticles =
    articleFilter === "semua"
      ? articlesList
      : articlesList.filter(
          (art) =>
            (art.pilar || "").toLowerCase() === articleFilter.toLowerCase(),
        );

  return (
    <div className="min-h-screen bg-[#EFE6D6] text-[#14301D] font-sans overflow-x-hidden selection:bg-[#A8D13F] selection:text-[#14301D]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#0C4A24]/10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
          <a
            href="#beranda"
            onClick={() => {
              setActiveNav("beranda");
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 sm:gap-3 group transition-transform duration-200 active:scale-95 min-w-0"
          >
            <MdnhLogo className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 transition-transform duration-300 ease-out group-hover:scale-105" />
            <div className="leading-tight truncate">
              <span className="block font-bold text-base sm:text-lg text-[#0C4A24] truncate">
                {SITE_CONTENT.brand_short}
              </span>
              <span className="block text-[10px] sm:text-[11px] text-[#14301D]/70 truncate">
                Madrasah Diniyah Nur Hidayah Depok
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-2 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 active:scale-95 ${
                    isActive
                      ? "bg-[#0C4A24]/10 text-[#0C4A24] font-bold"
                      : "text-[#14301D]/80 hover:text-[#0C4A24] hover:bg-[#F7F1E6]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIhsanModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 lg:px-6 py-2.5 rounded-full bg-[#0C4A24] text-white font-semibold text-xs lg:text-sm shadow-sm transition-all duration-300 ease-out hover:bg-[#0C4A24]/90 hover:-translate-y-0.5 hover:shadow-md active:scale-95 cursor-pointer"
            >
              <span>Daftar</span>
              <span className="text-[#F2B632]">→</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl text-[#0C4A24] transition-all duration-200 hover:bg-[#EFE6D6] active:scale-90 cursor-pointer shrink-0"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-90" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Dropdown Mobile */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-b border-[#0C4A24]/10 shadow-lg ${
            mobileMenuOpen
              ? "max-h-[440px] opacity-100"
              : "max-h-0 opacity-0 border-none"
          }`}
        >
          <div className="px-4 sm:px-6 py-4 space-y-1.5 text-sm font-medium">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block py-3 px-4 rounded-xl transition-all duration-200 active:scale-95 ${
                  activeNav === item.id
                    ? "bg-[#0C4A24]/10 text-[#0C4A24] font-bold"
                    : "text-[#14301D] hover:bg-[#F7F1E6]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIhsanModalOpen(true);
              }}
              className="w-full mt-3 py-3.5 rounded-full bg-[#0C4A24] text-white font-bold text-center shadow-sm transition-all duration-300 active:scale-95 cursor-pointer"
            >
              Daftar Kelas →
            </button>
          </div>
        </div>
      </header>

      {/* BERANDA: FULL-BLEED HERO SLIDER */}
      <section
        id="beranda"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
        className="relative w-full min-h-[78vh] sm:min-h-[82vh] lg:min-h-[88vh] flex items-center overflow-hidden bg-[#072E16] text-white scroll-mt-16 sm:scroll-mt-20"
      >
        {heroGallery.map((slide, idx) => (
          <div
            key={slide.id || idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              safeSlideIndex === idx
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            {!brokenPhotos[idx] ? (
              <img
                src={slide.image_url}
                alt={slide.title}
                onError={() =>
                  setBrokenPhotos((prev) => ({ ...prev, [idx]: true }))
                }
                className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  safeSlideIndex === idx ? "scale-105" : "scale-100"
                }`}
              />
            ) : (
              <div className="w-full h-full bg-[#0C4A24]" />
            )}
          </div>
        ))}

        {/* Overlay Gradasi Kontras Tinggi (Mobile & Desktop) */}
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#072E16]/95 via-[#0C4A24]/85 to-[#072E16]/45 sm:to-[#072E16]/25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#072E16]/85 via-transparent to-black/25 pointer-events-none" />

        {/* Tombol Panah Navigasi Desktop */}
        {heroGallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setActiveSlide(
                  (prev) =>
                    (prev - 1 + heroGallery.length) % heroGallery.length,
                )
              }
              aria-label="Slide sebelumnya"
              className="hidden md:flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#0C4A24] shadow-lg items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev + 1) % heroGallery.length)
              }
              aria-label="Slide berikutnya"
              className="hidden md:flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/85 hover:bg-white text-[#0C4A24] shadow-lg items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Konten Utama Hero */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-10 md:px-16 lg:px-20 pt-12 pb-28 sm:py-24">
          <div className="max-w-2xl space-y-4 sm:space-y-5">
            <p className="text-[11px] sm:text-sm font-bold tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#F2B632]">
              {SITE_CONTENT.hero_badge}
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-bold tracking-tight text-white leading-[1.15] sm:leading-[1.12] drop-shadow-sm">
              {SITE_CONTENT.hero_title}
            </h1>

            <p className="text-sm sm:text-lg text-[#EFE6D6]/95 leading-relaxed font-normal max-w-xl">
              {SITE_CONTENT.hero_subtitle}
            </p>

            <p className="border-l-2 border-[#F2B632] pl-3.5 text-xs sm:text-base italic text-[#A8D13F] font-medium">
              “{SITE_CONTENT.hero_quote}”
            </p>

            <div className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setIhsanModalOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#F2B632] text-[#14301D] font-bold text-sm sm:text-base shadow-lg transition-all duration-300 ease-out hover:bg-[#f7c14b] hover:-translate-y-0.5 hover:shadow-xl active:scale-95 cursor-pointer"
              >
                <span>Mulai Belajar Bersama</span>
                <span>→</span>
              </button>

              <a
                href="#program"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/45 backdrop-blur-md font-semibold text-sm sm:text-base transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 text-center"
              >
                <span>Lihat 5 Program Kelas</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bilah Bawah Hero: Caption Foto + Kontrol Mobile & Dots */}
        <div className="absolute bottom-4 sm:bottom-6 inset-x-0 z-20 px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3">
          {currentSlide && !brokenPhotos[safeSlideIndex] ? (
            <button
              type="button"
              onClick={() => setSelectedPhoto(currentSlide)}
              className="flex items-center gap-2 max-w-full sm:max-w-md px-3.5 py-1.5 sm:py-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs text-white/95 transition cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#A8D13F] shrink-0" />
              <span className="font-semibold text-[#F2B632] shrink-0">
                {currentSlide.badge}:
              </span>
              <span className="truncate">{currentSlide.title}</span>
              <span className="text-white/70 underline ml-1 shrink-0">
                Perbesar
              </span>
            </button>
          ) : (
            <div />
          )}

          {/* Indikator Dots + Tombol Geser Khusus Mobile */}
          <div className="flex items-center gap-2.5">
            {heroGallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) =>
                      (prev - 1 + heroGallery.length) % heroGallery.length,
                  )
                }
                aria-label="Slide sebelumnya"
                className="md:hidden w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center text-xs active:scale-90 cursor-pointer"
              >
                ‹
              </button>
            )}

            <div className="flex items-center gap-1.5 sm:gap-2">
              {heroGallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Lihat dokumentasi ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    safeSlideIndex === idx
                      ? "w-7 sm:w-9 bg-[#F2B632]"
                      : "w-3.5 sm:w-5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            {heroGallery.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % heroGallery.length)
                }
                aria-label="Slide berikutnya"
                className="md:hidden w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center text-xs active:scale-90 cursor-pointer"
              >
                ›
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION: TENTANG KAMI */}
      <section
        id="tentang-kami"
        className="py-16 sm:py-24 bg-[#F7F1E6] scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0C4A24]/10 text-[#0C4A24] text-xs font-bold uppercase tracking-wider">
                Tentang Kami
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold leading-snug">
                <span className="block text-[#14301D]">Lebih dari Sekadar</span>
                <span className="block text-[#0C4A24]">
                  Belajar Agama Sepekan Sekali
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#14301D]/85 leading-relaxed">
                {SITE_CONTENT.about_description}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#program"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C4A24] text-white text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#0C4A24]/90 transition active:scale-95"
                >
                  <span>Jelajahi Jadwal Kelas</span>
                  <span className="text-[#F2B632]">→</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIhsanModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0C4A24] border border-[#0C4A24]/20 text-xs sm:text-sm font-semibold hover:border-[#0C4A24] transition active:scale-95 cursor-pointer"
                >
                  <span>Konsultasi Pengurus</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-[#0C4A24]/10 shadow-sm space-y-6">
                <div className="flex items-center gap-3.5 sm:gap-4 pb-5 border-b border-[#0C4A24]/10">
                  <MdnhLogo className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-[#0C4A24]">
                      {SITE_CONTENT.about_title}
                    </h3>
                    <p className="text-xs text-[#14301D]/70">
                      Pilar Ilmu • {SITE_CONTENT.foundation_name}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
                  {coreValues.map((val, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#F7F1E6] border border-[#0C4A24]/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0C4A24]/30"
                    >
                      <h4 className="font-bold text-sm text-[#0C4A24] mb-1">
                        {val.title}
                      </h4>
                      <p className="text-xs text-[#14301D]/80 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0C4A24] text-[#EFE6D6] rounded-3xl p-6 sm:p-12 space-y-8 sm:space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#A8D13F]">
                Visi Madrasah
              </span>
              <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white leading-relaxed">
                “{SITE_CONTENT.vision_text}”
              </h3>
              <div className="w-12 h-1 rounded-full bg-[#F2B632] mx-auto pt-1" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {missions.map((m) => (
                <div
                  key={m.num}
                  className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
                >
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#F2B632] text-[#14301D] font-bold text-xs mb-3">
                    Misi {m.num}
                  </span>
                  <h4 className="font-bold text-base text-white mb-1.5">
                    {m.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#EFE6D6]/85 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PROGRAM BELAJAR (5 JENJANG KELAS TETAP) */}
      <section
        id="program"
        className="py-16 sm:py-24 bg-[#EFE6D6] scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0C4A24]">
              Program Pendidikan
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#0C4A24]">
              5 Jenjang Kelas Belajar Harian
            </h2>
            <div className="w-14 h-1.5 rounded-full bg-[#F2B632] mx-auto" />
            <p className="text-xs sm:text-sm text-[#14301D]/80 pt-1">
              Pilih kelas yang sesuai untuk melihat jadwal pertemuan dan fokus
              materi di MDNH.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
            {[
              { id: "semua", label: "Semua Program (5)" },
              { id: "sore", label: "Kelas Sore" },
              { id: "malam", label: "Kelas Malam" },
              { id: "dewasa", label: "Kelas Ibu & Dewasa" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProgramFilter(tab.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ease-out active:scale-95 cursor-pointer ${
                  programFilter === tab.id
                    ? "bg-[#0C4A24] text-white shadow-sm"
                    : "bg-white text-[#14301D] border border-[#0C4A24]/15 hover:border-[#0C4A24]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                className="bg-white border border-[#0C4A24]/10 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold mb-4 ${getBadgeStyle(
                      prog.category,
                    )}`}
                  >
                    {prog.tag}
                  </span>
                  <h3 className="text-xl font-bold text-[#0C4A24] mb-2.5">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-[#14301D]/80 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0C4A24]/10 flex items-center justify-between gap-3 text-xs font-semibold text-[#0C4A24]">
                  <span className="leading-snug">{prog.schedule}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        kategori: `Pendaftaran ${prog.title}`,
                      }));
                      setIhsanModalOpen(true);
                    }}
                    className="shrink-0 whitespace-nowrap underline hover:text-[#14301D] transition cursor-pointer"
                  >
                    Daftar →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: ARTIKEL & CATATAN NGAJI (DINAMIS DARI ADMIN) */}
      <section
        id="artikel"
        className="py-16 sm:py-24 bg-[#F7F1E6] border-t border-[#0C4A24]/10 scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-12 gap-5 sm:gap-6">
            <div className="max-w-xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#0C4A24]/10 text-[#0C4A24] text-xs font-bold uppercase tracking-wider mb-2">
                Artikel & Catatan Ngaji
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#14301D]">
                Hikmah & <span className="text-[#0C4A24]">Cerita Santri</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#14301D]/75 mt-2 leading-relaxed">
                Bacaan ringan seputar tips mengaji dari nol, fiqih ibadah
                harian, dan pembiasaan bahasa untuk keluarga MDNH.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["semua", "Sahabat Ngaji", "Fiqih Harian", "Bahasa"].map(
                (kategori) => {
                  const active =
                    articleFilter.toLowerCase() === kategori.toLowerCase();
                  return (
                    <button
                      key={kategori}
                      type="button"
                      onClick={() => setArticleFilter(kategori)}
                      className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                        active
                          ? "bg-[#0C4A24] text-white shadow-sm"
                          : "bg-white text-[#14301D] border border-[#0C4A24]/15 hover:border-[#0C4A24]"
                      }`}
                    >
                      {kategori === "semua" ? "Semua Artikel" : kategori}
                    </button>
                  );
                },
              )}
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center text-sm text-[#14301D]/70 border border-[#0C4A24]/10">
              Belum ada artikel pada kategori ini.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredArticles.map((art, idx) => (
                <article
                  key={art.id || idx}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#0C4A24]/10 shadow-sm flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg"
                >
                  <div>
                    <div
                      onClick={() => setSelectedArticle(art)}
                      className="relative aspect-[16/10] bg-[#14301D] overflow-hidden cursor-pointer"
                    >
                      <img
                        src={art.image_url || "/foto1.png"}
                        alt={art.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/foto1.png";
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#A8D13F] text-[#14301D] text-xs font-bold shadow-sm">
                        {art.pilar || "Sahabat Ngaji"}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 pb-4">
                      <div className="flex items-center gap-2 text-[11px] font-medium text-[#14301D]/65 mb-2.5">
                        <span>{art.author || "Tim Pengajar MDNH"}</span>
                        <span>•</span>
                        <span>{art.read_time || "3 menit baca"}</span>
                      </div>

                      <h3
                        onClick={() => setSelectedArticle(art)}
                        className="text-base sm:text-lg font-bold text-[#0C4A24] leading-snug mb-2.5 group-hover:text-[#14301D] transition cursor-pointer"
                      >
                        {art.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#14301D]/80 leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3">
                    <div className="pt-3.5 border-t border-[#0C4A24]/10 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(art)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C4A24] hover:text-[#14301D] transition cursor-pointer"
                      >
                        <span>Baca Selengkapnya</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION: KONTAK KAMI */}
      <section
        id="kontak"
        className="bg-[#EFE6D6] scroll-mt-16 sm:scroll-mt-20"
      >
        <div className="bg-[#0C4A24] text-white pt-14 sm:pt-16 pb-32 sm:pb-36 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 text-[#EFE6D6] text-xs font-semibold tracking-wider uppercase">
              Kontak Kami
            </span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Hubungi & Kunjungi MDNH
            </h2>
            <div className="w-14 h-1.5 rounded-full bg-[#F2B632] mx-auto" />
            <p className="text-xs sm:text-base text-[#EFE6D6]/85 max-w-xl mx-auto font-light">
              Kami siap menyambut Abi, Umi, dan ananda dengan hangat. Pilih
              kanal komunikasi yang paling nyaman di bawah ini.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 pb-16 sm:pb-20">
          <div className="grid md:grid-cols-2 gap-5 sm:gap-8">
            <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-md border border-[#0C4A24]/10 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0C4A24]/10 text-[#0C4A24] flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#14301D]">
                  Hubungi via WhatsApp dan Email
                </h3>
                <p className="text-xs sm:text-sm text-[#14301D]/75 leading-relaxed">
                  Untuk pertanyaan mengenai jadwal kelas harian, pendaftaran
                  santri anak maupun kelas dewasa, serta titip Ihsan.
                </p>
                <div className="pt-1 space-y-1">
                  <p className="text-base sm:text-lg font-bold text-[#0C4A24]">
                    {SITE_CONTENT.contact_whatsapp_display}
                  </p>
                  <p className="text-xs sm:text-sm text-[#14301D]/75">
                    Email:{" "}
                    <a
                      href={`mailto:${SITE_CONTENT.contact_email}`}
                      className="font-semibold text-[#0C4A24] underline hover:text-[#14301D] transition"
                    >
                      {SITE_CONTENT.contact_email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="pt-6 space-y-2.5">
                <a
                  href={baseWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-3.5 px-5 rounded-2xl bg-[#F7F1E6] text-[#0C4A24] font-bold text-sm text-center transition-all duration-300 ease-out hover:bg-[#0C4A24] hover:text-white active:scale-95"
                >
                  Chat Sekarang →
                </a>
                <a
                  href={`mailto:${SITE_CONTENT.contact_email}`}
                  className="block w-full py-3 px-5 rounded-2xl border border-[#0C4A24]/15 text-[#0C4A24] font-semibold text-xs sm:text-sm text-center transition-all duration-300 ease-out hover:border-[#0C4A24] hover:bg-[#F7F1E6]/60 active:scale-95"
                >
                  Kirim Email Resmi →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-md border border-[#0C4A24]/10 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2B632]/20 text-[#0C4A24] flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      ry="5"
                      strokeWidth={2}
                    />
                    <path
                      strokeWidth={2}
                      d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"
                    />
                    <line
                      x1="17.5"
                      y1="6.5"
                      x2="17.51"
                      y2="6.5"
                      strokeWidth={2}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#14301D]">
                  Ikuti Perjalanan Kami
                </h3>
                <p className="text-xs sm:text-sm text-[#14301D]/75 leading-relaxed">
                  Temukan kegiatan mengaji harian, pengingat kebaikan, kosakata
                  bahasa, dan cerita dari Sahabat MDNH di Instagram.
                </p>
                <p className="text-base sm:text-lg font-bold text-[#0C4A24] pt-1">
                  {SITE_CONTENT.contact_instagram}
                </p>
              </div>

              <div className="pt-6">
                <a
                  href={SITE_CONTENT.contact_instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-3.5 px-5 rounded-2xl bg-[#F7F1E6] text-[#0C4A24] font-bold text-sm text-center transition-all duration-300 ease-out hover:bg-[#0C4A24] hover:text-white active:scale-95"
                >
                  Kunjungi Instagram →
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-md border border-[#0C4A24]/10 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#A8D13F]/30 text-[#0C4A24] flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#14301D]">
                  Tanya Jadwal & Pendaftaran
                </h3>
                <p className="text-xs sm:text-sm text-[#14301D]/75 leading-relaxed">
                  Belum lancar membaca Al-Qur’an? Tidak apa-apa. Semua boleh
                  mulai dari awal bersama Abi, Umi, dan Kakak-kakak.
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#0C4A24] pt-1">
                  Athfal • Tamhidi • Mubtadhi • Mutamayaiz • Tahsin Dewasa
                </p>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => setIhsanModalOpen(true)}
                  className="block w-full py-3.5 px-5 rounded-2xl bg-[#F7F1E6] text-[#0C4A24] font-bold text-sm text-center transition-all duration-300 ease-out hover:bg-[#0C4A24] hover:text-white active:scale-95 cursor-pointer"
                >
                  Isi Form Sapaan →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-9 shadow-md border border-[#0C4A24]/10 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
              <div className="space-y-3.5 sm:space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2B632]/25 text-[#0C4A24] flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#14301D]">
                  Kunjungi Kami
                </h3>
                <p className="text-xs sm:text-sm text-[#14301D]/75 leading-relaxed">
                  Ingin mengenal MDNH lebih dekat? Anda dapat mengunjungi
                  langsung lokasi belajar kami:
                </p>
                <p className="text-xs font-semibold text-[#0C4A24] leading-relaxed">
                  {SITE_CONTENT.contact_address}
                </p>

                <div className="w-full h-44 sm:h-48 rounded-2xl overflow-hidden border border-[#0C4A24]/15 bg-[#EFE6D6]">
                  <iframe
                    src={SITE_CONTENT.contact_maps_embed}
                    className="w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Lokasi Gedung Al Azhar Yayasan Nur Hidayah Depok"
                  />
                </div>
              </div>

              <div className="pt-5">
                <a
                  href={SITE_CONTENT.contact_maps_link}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-3.5 px-5 rounded-2xl bg-[#F7F1E6] text-[#0C4A24] font-bold text-sm text-center transition-all duration-300 ease-out hover:bg-[#0C4A24] hover:text-white active:scale-95"
                >
                  Buka di Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER + LINK PORTAL ADMIN */}
      <footer className="bg-[#0C4A24] text-[#EFE6D6] pt-12 sm:pt-14 pb-24 sm:pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 pb-10 border-b border-white/15 text-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MdnhLogo className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                <div>
                  <p className="font-bold text-base text-white">
                    {SITE_CONTENT.brand_name}
                  </p>
                  <p className="text-xs text-[#A8D13F]">
                    {SITE_CONTENT.hero_title}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#EFE6D6]/75 leading-relaxed">
                Bagian dari ekosistem {SITE_CONTENT.foundation_name}. Mendalami
                agama, menguasai bahasa, untuk semua usia.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-[#F2B632] text-xs uppercase tracking-wider">
                Alamat Madrasah
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE6D6]/85 leading-relaxed">
                {SITE_CONTENT.contact_address}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-[#F2B632] text-xs uppercase tracking-wider">
                Kontak Resmi
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE6D6]/85">
                WhatsApp:{" "}
                <a
                  href={baseWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-[#A8D13F] transition"
                >
                  {SITE_CONTENT.contact_whatsapp_display}
                </a>
              </p>
              <p className="text-xs sm:text-sm text-[#EFE6D6]/85">
                Email:{" "}
                <a
                  href={`mailto:${SITE_CONTENT.contact_email}`}
                  className="underline hover:text-[#A8D13F] transition"
                >
                  {SITE_CONTENT.contact_email}
                </a>
              </p>
              <p className="text-xs sm:text-sm text-[#EFE6D6]/85">
                Instagram:{" "}
                <a
                  href={SITE_CONTENT.contact_instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-[#A8D13F] transition"
                >
                  {SITE_CONTENT.contact_instagram}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#EFE6D6]/65 gap-3 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {SITE_CONTENT.brand_name} —{" "}
              {SITE_CONTENT.foundation_name}.
            </p>
            <button
              type="button"
              onClick={openAdminMode}
              className="text-[#EFE6D6]/75 hover:text-[#F2B632] underline transition cursor-pointer py-1"
            >
              Portal Admin Pengurus
            </button>
          </div>
        </div>
      </footer>

      {/* TOMBOL KONSULTASI MENGAMBANG */}
      <button
        type="button"
        onClick={() => setIhsanModalOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-[#0C4A24] text-white border border-[#F2B632]/50 font-semibold text-xs sm:text-sm shadow-xl transition-all duration-300 hover:bg-[#072E16] hover:-translate-y-0.5 active:scale-95 cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#A8D13F] animate-pulse shrink-0" />
        <span>Tanya Jadwal / Daftar</span>
      </button>

      {/* MODAL LIGHTBOX FOTO DOKUMENTASI */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white text-[#14301D] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#0C4A24]/20 flex flex-col max-h-[90dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#14301D] flex-1 min-h-0 flex items-center justify-center overflow-hidden">
              <img
                src={selectedPhoto.image_url}
                alt={selectedPhoto.title}
                className="w-full h-full max-h-[60dvh] object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#0C4A24] transition cursor-pointer"
                aria-label="Tutup foto"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 bg-[#F7F1E6] shrink-0">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-[#0C4A24] text-[#F2B632] text-xs font-bold mb-1.5">
                  {selectedPhoto.badge}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#0C4A24]">
                  {selectedPhoto.title}
                </h3>
                {selectedPhoto.description && (
                  <p className="text-xs sm:text-sm text-[#14301D]/80 mt-0.5">
                    {selectedPhoto.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedPhoto(null);
                  setIhsanModalOpen(true);
                }}
                className="w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-full bg-[#F2B632] text-[#14301D] font-bold text-xs sm:text-sm transition-all hover:bg-[#F2B632]/90 active:scale-95 cursor-pointer text-center"
              >
                Daftar Sekarang →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FORM SAPAAN (5 KELAS) */}
      {ihsanModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={() => setIhsanModalOpen(false)}
        >
          <div
            className="bg-[#F7F1E6] text-[#14301D] rounded-3xl max-w-md w-full p-5 sm:p-8 shadow-2xl border border-[#0C4A24]/15 space-y-4 sm:space-y-5 my-auto max-h-[92dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <MdnhLogo className="w-10 h-10 shrink-0" />
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-[#0C4A24] leading-tight">
                    Form Sapaan MDNH
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#14301D]/70">
                    Terhubung langsung ke WhatsApp Pengurus
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIhsanModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#EFE6D6] text-[#14301D] flex items-center justify-center hover:bg-[#0C4A24] hover:text-white transition cursor-pointer shrink-0"
                aria-label="Tutup modal"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleModalSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block font-semibold text-[#0C4A24] mb-1">
                  Nama Abi / Umi / Calon Santri
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Umi Aisyah"
                  value={formData.nama}
                  onChange={(e) =>
                    setFormData({ ...formData, nama: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
                />
              </div>

              <div>
                <label className="block font-semibold text-[#0C4A24] mb-1">
                  Pilihan Kelas / Keperluan
                </label>
                <select
                  value={formData.kategori}
                  onChange={(e) =>
                    setFormData({ ...formData, kategori: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
                >
                  {PROGRAMS_LIST.map((prog, idx) => (
                    <option key={prog.id} value={`Pendaftaran ${prog.title}`}>
                      {idx + 1}. Pendaftaran {prog.title} ({prog.schedule})
                    </option>
                  ))}
                  <option value="Konsultasi">6. Konsultasi</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#0C4A24] mb-1">
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Misal: Usia ananda 8 tahun, ingin mulai dari Iqra..."
                  value={formData.catatan}
                  onChange={(e) =>
                    setFormData({ ...formData, catatan: e.target.value })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0C4A24]/20 focus:outline-none focus:border-[#0C4A24] text-base sm:text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#0C4A24] text-[#F2B632] font-bold shadow-md transition-all duration-300 ease-out hover:bg-[#0C4A24]/90 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              >
                Kirim Pesan via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL BACA ARTIKEL LENGKAP */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white text-[#14301D] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#0C4A24]/15 flex flex-col max-h-[90dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 sm:h-64 bg-[#14301D] shrink-0">
              <img
                src={selectedArticle.image_url || "/foto1.png"}
                alt={selectedArticle.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/foto1.png";
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#0C4A24] transition cursor-pointer"
                aria-label="Tutup bacaan"
              >
                ✕
              </button>
              <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#A8D13F] text-[#14301D] text-xs font-bold mb-1.5">
                  {selectedArticle.pilar || "Sahabat Ngaji"}
                </span>
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-white/90">
                  <span>{selectedArticle.author || "Tim Pengajar MDNH"}</span>
                  <span>•</span>
                  <span>{selectedArticle.read_time || "3 menit baca"}</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-4 sm:space-y-5 overflow-y-auto flex-1 min-h-0">
              <h3 className="text-lg sm:text-2xl font-bold text-[#0C4A24] leading-snug">
                {selectedArticle.title}
              </h3>

              <div className="space-y-3.5 sm:space-y-4 text-sm sm:text-base text-[#14301D]/85 leading-relaxed">
                {(selectedArticle.content || selectedArticle.excerpt || "")
                  .split("\n\n")
                  .filter(Boolean)
                  .map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
              </div>
            </div>

            <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-[#F7F1E6] border-t border-[#0C4A24]/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-[#0C4A24]/25 text-[#0C4A24] text-xs font-semibold hover:bg-white transition cursor-pointer"
              >
                Tutup Bacaan
              </button>

              <button
                type="button"
                onClick={() => {
                  const targetClass =
                    selectedArticle.recommended_class ||
                    "Pendaftaran Kelas Athfal";
                  setSelectedArticle(null);
                  setFormData((prev) => ({
                    ...prev,
                    kategori: targetClass,
                  }));
                  setIhsanModalOpen(true);
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#F2B632] text-[#14301D] text-xs sm:text-sm font-bold shadow-sm hover:bg-[#F2B632]/90 transition active:scale-95 cursor-pointer"
              >
                Tanya Jadwal Kelas Ini →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
