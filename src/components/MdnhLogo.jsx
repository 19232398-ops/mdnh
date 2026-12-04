import React, { useId } from "react";

export default function MdnhLogo({ className = "w-11 h-11" }) {
  const uid = useId().replace(/:/g, "");
  const archId = `mdnh-arch-${uid}`;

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
        {/* Busur teks mengikuti lengkungan logo asli */}
        <path id={archId} d="M 38,117 A 62,62 0 1,1 162,117" />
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

      {/* Tulisan Melengkung: MADRASAH DINIYAH NUR HIDAYAH */}
      <text
        fill="#FFFFFF"
        fontSize="10.4"
        fontWeight="400"
        letterSpacing="0.85"
        style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
      >
        <textPath href={`#${archId}`} startOffset="50%" textAnchor="middle">
          MADRASAH DINIYAH NUR HIDAYAH
        </textPath>
      </text>

      {/* Bulan Sabit Terbuka, Bintang & Kubah Masjid Emas */}
      <g fill="#F4BE37">
        {/* Bulan Sabit Menghadap Atas */}
        <path d="M 96.3,65.2 A 4.4,4.4 0 1,0 103.7,65.2 A 3.4,3.4 0 1,1 96.3,65.2 Z" />
        {/* Bintang di Dalam Lengkungan Bulan */}
        <polygon points="100,64.8 100.6,66.4 102.3,66.5 101,67.5 101.4,69.1 100,68.2 98.6,69.1 99,67.5 97.7,66.5 99.4,66.4" />
        {/* Tiang & Ornamen Tengah */}
        <rect x="99.1" y="71.6" width="1.8" height="8.5" />
        <circle cx="100" cy="75.5" r="2" />
        {/* Kubah Masjid Tinggi & Proporsional */}
        <path d="M 100,79.5 C 96.5,87.5 62,92 62,108.5 C 62,114.5 63.5,118 65.5,120.5 Q 100,113.5 134.5,120.5 C 136.5,118 138,114.5 138,108.5 C 138,92 103.5,87.5 100,79.5 Z" />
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
