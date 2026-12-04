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
        {/* Busur diperpanjang (radius 67) agar M dan H tidak terpotong di browser mobile */}
        <path id={archId} d="M 33,122 A 67,67 0 1,1 167,122" />
      </defs>

      <polygon
        points="100,10 190,78 155,186 45,186 10,78"
        fill="#0C4A24"
        stroke="#F2B632"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      <text
        fill="#FFFFFF"
        fontSize="9.8"
        fontWeight="600"
        letterSpacing="0.7"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        <textPath href={`#${archId}`} startOffset="50%" textAnchor="middle">
          MADRASAH DINIYAH NUR HIDAYAH
        </textPath>
      </text>

      <g fill="#F2B632">
        <rect x="98.8" y="71" width="2.4" height="10" />
        <circle cx="100" cy="75.5" r="2.2" />
        <path d="M96.2 63.5 A 4.8 4.8 0 1 0 103.8 63.5 A 3.7 3.7 0 1 1 96.2 63.5 Z" />
        <polygon points="100,63.2 100.8,65.2 102.9,65.2 101.2,66.4 101.8,68.4 100,67.2 98.2,68.4 98.8,66.4 97.1,65.2 99.2,65.2" />
        <path d="M100 80 C95 88, 66 93, 66 108 C66 111.5, 67.5 113.5, 69 114.5 Q100 110.5 131 114.5 C132.5 113.5, 134 111.5, 134 108 C134 93, 105 88, 100 80 Z" />
      </g>

      <path
        d="M72 117 Q86 116 100 124.5 Q114 116 128 117 L135 136 Q117 135 100 144 Q83 135 65 136 Z"
        fill="#FFFFFF"
      />
      <path
        d="M63 134 L61 139 Q81 139 100 148.5 Q119 139 139 139 L137 134"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      <path
        d="M50 165.5 C54 161.5, 58 157, 63 157 L137 157 C142 157, 146 161.5, 150 165.5 C146 169.5, 142 174, 137 174 L63 174 C58 174, 54 169.5, 50 165.5 Z"
        fill="#FFFFFF"
        stroke="#F2B632"
        strokeWidth="2"
      />
      <text
        x="102.5"
        y="169.8"
        textAnchor="middle"
        fill="#0C4A24"
        fontSize="12.5"
        fontWeight="700"
        letterSpacing="4.8"
        style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
      >
        DEPOK
      </text>
    </svg>
  );
}
