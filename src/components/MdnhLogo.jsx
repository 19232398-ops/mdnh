import React, { useId, useState } from "react";

export default function MdnhLogo({ className = "w-11 h-11" }) {
  const uid = useId().replace(/:/g, "");
  const archId = `mdnh-arch-${uid}`;
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/logomdnh.jpeg"
        alt="Logo Resmi Madrasah Diniyah Nur Hidayah Depok"
        onError={() => setImgError(true)}
        className={`${className} object-contain rounded-full bg-white p-0.5 select-none`}
        draggable={false}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logo Resmi Madrasah Diniyah Nur Hidayah Depok"
    >
      <defs>
        {/* Busur diperpanjang sampai y=123 agar huruf M dan H tidak pernah terpotong */}
        <path id={archId} d="M 35,123 A 65,65 0 1,1 165,123" />
      </defs>

      {/* Segi Lima Hijau Tua Pekat dengan Garis Tepi Emas */}
      <polygon
        points="100,15 190,81 155,187 45,187 10,81"
        fill="#0B4221"
        stroke="#F4BE37"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Garis Aksen Tipis di Dalam Bingkai Emas */}
      <polygon
        points="100,18.2 186.8,82 153,184.2 47,184.2 13.2,82"
        fill="none"
        stroke="#F4BE37"
        strokeWidth="0.7"
        strokeOpacity="0.65"
        strokeLinejoin="round"
      />

      {/* Tulisan Melengkung Utuh: MADRASAH DINIYAH NUR HIDAYAH */}
      <text
        fill="#FFFFFF"
        fontSize="10.2"
        fontWeight="400"
        letterSpacing="0.85"
        style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
      >
        <textPath href={`#${archId}`} startOffset="50%" textAnchor="middle">
          MADRASAH DINIYAH NUR HIDAYAH
        </textPath>
      </text>

      {/* Bulan Sabit Terbuka, Bintang & Kubah Masjid Kokoh Sesuai Logo Asli */}
      <g fill="#F4BE37">
        {/* Bulan Sabit Menghadap Atas */}
        <path d="M 96.3,63.2 A 4.4,4.4 0 1,0 103.7,63.2 A 3.4,3.4 0 1,1 96.3,63.2 Z" />
        {/* Bintang di Dalam Lengkungan Bulan */}
        <polygon points="100,62.8 100.6,64.4 102.3,64.5 101,65.5 101.4,67.1 100,66.2 98.6,67.1 99,65.5 97.7,64.5 99.4,64.4" />
        {/* Tiang & Ornamen Tengah */}
        <rect x="99" y="69.5" width="2" height="9" />
        <circle cx="100" cy="73.5" r="2.1" />
        {/* Kubah Masjid Berdinding Tegak & Bahu Bulat Penuh */}
        <path d="M 100,77.5 C 97,85 62,88.5 62,104 L 62,113.5 C 62,116.5 63.5,119 65.5,121 Q 100,113.5 134.5,121 C 136.5,119 138,116.5 138,113.5 L 138,104 C 138,88.5 103,85 100,77.5 Z" />
      </g>

      {/* Kitab / Al-Qur'an Terbuka */}
      <path
        d="M 83,118.5 Q 93,118 100,130.5 Q 107,118 117,118.5 L 128,135.5 Q 112,135 100,143.5 Q 88,135 72,135.5 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 73,124 L 66,138 Q 85,138.5 100,147.5 Q 115,138.5 134,138 L 127,124"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Pita DEPOK Berundak (Kurung Kurawal Elegan) */}
      <path
        d="M 55,168.5 C 55,164.5 59.5,162.5 64.5,162.5 C 66,160.2 68.5,159.5 72,159.5 L 128,159.5 C 131.5,159.5 134,160.2 135.5,162.5 C 140.5,162.5 145,164.5 145,168.5 C 145,172.5 140.5,174.5 135.5,174.5 C 134,176.8 131.5,177.5 128,177.5 L 72,177.5 C 68.5,177.5 66,176.8 64.5,174.5 C 59.5,174.5 55,172.5 55,168.5 Z"
        fill="#FFFFFF"
        stroke="#F4BE37"
        strokeWidth="1.8"
      />
      <text
        x="102"
        y="172.5"
        textAnchor="middle"
        fill="#0B4221"
        fontSize="12.2"
        fontWeight="600"
        letterSpacing="4.8"
        style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
      >
        DEPOK
      </text>
    </svg>
  );
}
