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
        {/* Busur elips lebar mengikuti lereng segi lima kiri dan kanan seperti logo asli */}
        <path id={archId} d="M 38,119 C 38,44 162,44 162,119" />
      </defs>

      {/* Bingkai Segi Lima Hijau Pekat & Garis Emas Ramping */}
      <polygon
        points="100,15 190,81 155,187 45,187 10,81"
        fill="#0B4221"
        stroke="#F4BE37"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Teks Melengkung: MADRASAH DINIYAH NUR HIDAYAH */}
      <text
        fill="#FFFFFF"
        fontSize="10.3"
        fontWeight="400"
        letterSpacing="0.85"
        style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
      >
        <textPath href={`#${archId}`} startOffset="50%" textAnchor="middle">
          MADRASAH DINIYAH NUR HIDAYAH
        </textPath>
      </text>

      {/* Bulan Sabit & Bintang di Dalam Lingkaran Puncak Kubah */}
      <g fill="#F4BE37">
        {/* Lingkaran/Cincin Bulan Sabit */}
        <path d="M 100,66 A 4.3,4.3 0 1,0 100,74.6 A 4.3,4.3 0 1,0 100,66 Z M 100,67.4 A 2.9,2.9 0 1,1 100,73.2 A 2.9,2.9 0 1,1 100,67.4 Z" />
        {/* Bintang Kecil di Dalam Lingkaran */}
        <polygon points="100,68.1 100.6,69.5 102,69.6 100.9,70.5 101.2,71.9 100,71.1 98.8,71.9 99.1,70.5 98,69.6 99.4,69.5" />
        {/* Tiang & Ornamen Tengah */}
        <rect x="99.1" y="74.2" width="1.8" height="8.5" />
        <circle cx="100" cy="78" r="1.9" />
        {/* Kubah Masjid Lebar */}
        <path d="M 100,81.5 C 96,89 62,93.5 62,110.5 C 62,114.5 63.5,117 65,118.5 Q 100,114 135,118.5 C 136.5,117 138,114.5 138,110.5 C 138,93.5 104,89 100,81.5 Z" />
      </g>

      {/* Kitab / Al-Qur'an Terbuka */}
      <path
        d="M 71,121.5 Q 85.5,120.5 100,129 Q 114.5,120.5 129,121.5 L 136,140.5 Q 118,139.5 100,148.5 Q 82,139.5 64,140.5 Z"
        fill="#FFFFFF"
      />
      <path
        d="M 62,138.5 L 60,144 Q 80.5,144 100,153.5 Q 119.5,144 140,144 L 138,138.5"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Pita DEPOK dengan Ujung Kurung Membulat */}
      <path
        d="M 55,169 C 55,164.5 60,161 66,161 L 134,161 C 140,161 145,164.5 145,169 C 145,173.5 140,177 134,177 L 66,177 C 60,177 55,173.5 55,169 Z"
        fill="#FFFFFF"
        stroke="#F4BE37"
        strokeWidth="1.8"
      />
      <text
        x="102.2"
        y="173.2"
        textAnchor="middle"
        fill="#0B4221"
        fontSize="12.2"
        fontWeight="600"
        letterSpacing="4.6"
        style={{ fontFamily: "'Times New Roman', Georgia, serif" }}
      >
        DEPOK
      </text>
    </svg>
  );
}
