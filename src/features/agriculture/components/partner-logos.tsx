import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
  width?: number;
  height?: number;
}

// ==========================================
// KENYAN TELECOMMUNICATION PARTNERS
// ==========================================

export function SafaricomLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 240 68"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Safaricom logo"
    >
      <rect width="240" height="68" rx="8" fill="#00A651" />
      {/* Safaricom Red Arc / Flare */}
      <path
        d="M 28 50 C 28 24, 52 14, 76 18 C 58 24, 46 36, 44 50 Z"
        fill="#EB1C24"
      />
      {/* Radio Wave Signal arcs */}
      <circle cx="36" cy="46" r="6" fill="#FFFFFF" />
      <path
        d="M 32 32 C 42 28, 54 32, 60 42"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 30 22 C 48 16, 68 22, 74 38"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Typography: Safaricom */}
      <text
        x="88"
        y="42"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-0.5"
      >
        Safaricom
      </text>
      <text
        x="89"
        y="56"
        fill="#D1FAE5"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="600"
        fontSize="9.5"
        letterSpacing="0.8"
      >
        KILIMO &amp; DIGIFARM
      </text>
    </svg>
  );
}

export function DigiFarmLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.5;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DigiFarm logo"
    >
      <rect width="220" height="64" rx="8" fill="#084E2C" />
      {/* Circular Emblem with Sprout & Cell Phone Signal */}
      <circle cx="32" cy="32" r="22" fill="#00A651" />
      <circle cx="32" cy="32" r="18" fill="#084E2C" />
      {/* Sprout Leaves */}
      <path
        d="M 32 40 C 32 30, 24 24, 20 25 C 20 31, 26 38, 32 40 Z"
        fill="#A3E635"
      />
      <path
        d="M 32 40 C 32 28, 42 22, 45 24 C 45 31, 38 38, 32 40 Z"
        fill="#00A651"
      />
      {/* Stem */}
      <path d="M 32 40 L 32 46" stroke="#A3E635" strokeWidth="2.5" strokeLinecap="round" />
      {/* Sun Ray */}
      <circle cx="32" cy="18" r="3" fill="#FACC15" />

      {/* Typography: DigiFarm */}
      <text
        x="64"
        y="35"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="21"
      >
        DigiFarm
      </text>
      {/* USSD Tag */}
      <rect x="64" y="42" width="60" height="15" rx="3" fill="#FACC15" />
      <text
        x="69"
        y="53"
        fill="#084E2C"
        fontFamily="monospace"
        fontWeight="800"
        fontSize="10"
        letterSpacing="0.5"
      >
        *283#
      </text>
      <text
        x="130"
        y="53"
        fill="#D1FAE5"
        fontFamily="system-ui, sans-serif"
        fontWeight="600"
        fontSize="9"
      >
        by Safaricom
      </text>
    </svg>
  );
}

export function AirtelLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.4;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 200 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Airtel Kenya logo"
    >
      <rect width="200" height="64" rx="8" fill="#E40000" />
      {/* Airtel iconic curved ribbon 'a' */}
      <g transform="translate(14, 10)">
        <circle cx="22" cy="22" r="20" fill="#FFFFFF" opacity="0.15" />
        <path
          d="M 22 8 C 13 8, 8 14, 8 22 C 8 30, 13 36, 22 36 C 29 36, 34 32, 35 27 L 29 27 C 28 30, 25 32, 22 32 C 16 32, 13 28, 13 22 C 13 16, 17 12, 22 12 C 26 12, 28 14, 29 17 L 35 17 C 34 11, 29 8, 22 8 Z"
          fill="#FFFFFF"
        />
        <circle cx="22" cy="22" r="4.5" fill="#FFFFFF" />
      </g>
      {/* Airtel Text */}
      <text
        x="66"
        y="37"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="-0.5"
      >
        airtel
      </text>
      <text
        x="67"
        y="51"
        fill="#FFD2D2"
        fontFamily="system-ui, sans-serif"
        fontWeight="600"
        fontSize="9.5"
        letterSpacing="0.6"
      >
        MONEY KILIMO
      </text>
    </svg>
  );
}

export function TelkomLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.4;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 200 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Telkom Kenya logo"
    >
      <rect width="200" height="64" rx="8" fill="#0F172A" />
      {/* Orange Swirl Icon */}
      <g transform="translate(16, 12)">
        <circle cx="20" cy="20" r="18" fill="#FF5E00" />
        <path
          d="M 12 16 L 28 16 M 20 16 L 20 28"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="27" cy="13" r="3.5" fill="#38BDF8" />
      </g>
      <text
        x="66"
        y="36"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="22"
      >
        telkom
      </text>
      <text
        x="67"
        y="50"
        fill="#FB923C"
        fontFamily="system-ui, sans-serif"
        fontWeight="600"
        fontSize="9.5"
        letterSpacing="0.8"
      >
        AGRI-CONNECT
      </text>
    </svg>
  );
}

// ==========================================
// KENYAN COMMERCIAL BANKS & FINANCIAL INSTITUTIONS
// ==========================================

export function EquityLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.5;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 210 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Equity Bank logo"
    >
      <rect width="210" height="64" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      {/* Equity iconic terracotta gable roof */}
      <g transform="translate(14, 12)">
        {/* Roof Gable */}
        <path
          d="M 3 24 L 21 6 L 39 24 L 33 24 L 21 12 L 9 24 Z"
          fill="#A32A29"
        />
        {/* Base Pillar Block */}
        <rect x="9" y="26" width="24" height="10" fill="#A32A29" rx="1.5" />
      </g>
      {/* Typography: EQUITY */}
      <text
        x="64"
        y="35"
        fill="#A32A29"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="0.5"
      >
        EQUITY
      </text>
      <text
        x="65"
        y="50"
        fill="#475569"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9"
        letterSpacing="0.6"
      >
        KILIMO BIASHARA
      </text>
    </svg>
  );
}

export function KcbLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.4;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 200 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KCB Bank logo"
    >
      <rect width="200" height="64" rx="8" fill="#589B36" />
      {/* KCB Lion Crest Emblem */}
      <g transform="translate(12, 10)">
        <rect width="44" height="44" rx="6" fill="#467E2B" />
        {/* Stylized Lion head / mane */}
        <circle cx="22" cy="20" r="11" fill="#FACC15" />
        <path
          d="M 16 18 Q 22 13 28 18 Q 28 26 22 28 Q 16 26 16 18 Z"
          fill="#589B36"
        />
        <circle cx="20" cy="18" r="1.5" fill="#FFFFFF" />
        <circle cx="24" cy="18" r="1.5" fill="#FFFFFF" />
        <path d="M 22 20 L 22 23 M 20 22 L 24 22" stroke="#FFFFFF" strokeWidth="1.2" />
        {/* Star / crown */}
        <polygon points="22,7 24,11 28,11 25,13 26,17 22,14 18,17 19,13 16,11 20,11" fill="#FACC15" />
      </g>
      {/* Typography: KCB */}
      <text
        x="66"
        y="35"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="24"
        letterSpacing="0.5"
      >
        KCB
      </text>
      <text
        x="67"
        y="50"
        fill="#FEF08A"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="0.6"
      >
        MOBIGROW AGRI
      </text>
    </svg>
  );
}

export function CoopBankLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.8;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 230 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Co-operative Bank logo"
    >
      <rect width="230" height="64" rx="8" fill="#006837" />
      {/* Cooperative emblem: Interlocking hands / wheat sheaf */}
      <g transform="translate(14, 11)">
        <circle cx="21" cy="21" r="20" fill="#004D28" stroke="#FDB913" strokeWidth="1.5" />
        <path
          d="M 12 26 C 14 16, 21 14, 28 20 C 26 28, 18 30, 12 26 Z"
          fill="#FDB913"
        />
        <circle cx="21" cy="21" r="5" fill="#FFFFFF" />
        <path d="M 21 8 L 21 34" stroke="#FDB913" strokeWidth="1.5" strokeDasharray="2,2" />
      </g>
      {/* Typography: CO-OP BANK */}
      <text
        x="65"
        y="32"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="16"
        letterSpacing="0.3"
      >
        CO-OP BANK
      </text>
      <text
        x="66"
        y="45"
        fill="#FDB913"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="0.5"
      >
        WEZESHA AGRI &amp; SACCO
      </text>
      <text
        x="66"
        y="56"
        fill="#D1FAE5"
        fontFamily="system-ui, sans-serif"
        fontSize="7.5"
        fontStyle="italic"
      >
        We are you
      </text>
    </svg>
  );
}

export function AbsaLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.4;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 200 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Absa Bank Kenya logo"
    >
      <rect width="200" height="64" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      {/* Iconic Absa Red Circle */}
      <g transform="translate(16, 12)">
        <circle cx="20" cy="20" r="19" fill="#AF001E" />
        <text
          x="20"
          y="26"
          fill="#FFFFFF"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="15"
          letterSpacing="-0.5"
        >
          absa
        </text>
      </g>
      <text
        x="66"
        y="33"
        fill="#AF001E"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="18"
      >
        Absa Kenya
      </text>
      <text
        x="67"
        y="48"
        fill="#475569"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9.5"
        letterSpacing="0.4"
      >
        AGRIBUSINESS FUND
      </text>
    </svg>
  );
}

export function NcbaLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.4;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 200 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NCBA Bank logo"
    >
      <rect width="200" height="64" rx="8" fill="#132338" />
      {/* Geometric interlocking diamond logo */}
      <g transform="translate(14, 12)">
        <polygon points="12,20 20,6 28,20 20,34" fill="#C5A059" />
        <polygon points="20,20 28,6 36,20 28,34" fill="#E5C37A" opacity="0.8" />
      </g>
      <text
        x="62"
        y="34"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="21"
        letterSpacing="0.8"
      >
        NCBA
      </text>
      <text
        x="63"
        y="49"
        fill="#E5C37A"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9"
        letterSpacing="0.6"
      >
        ASSET FINANCE (TRACTORS)
      </text>
    </svg>
  );
}

export function FamilyBankLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 210 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Family Bank logo"
    >
      <rect width="210" height="64" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
      {/* Orange & Blue House/Family Emblem */}
      <g transform="translate(14, 12)">
        <rect width="40" height="40" rx="8" fill="#F97316" />
        <path
          d="M 10 24 L 20 12 L 30 24 L 26 24 L 20 16 L 14 24 Z"
          fill="#FFFFFF"
        />
        <rect x="15" y="25" width="10" height="9" fill="#1E3A8A" rx="1" />
      </g>
      <text
        x="64"
        y="33"
        fill="#1E3A8A"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="17"
      >
        Family Bank
      </text>
      <text
        x="65"
        y="48"
        fill="#F97316"
        fontFamily="system-ui, sans-serif"
        fontWeight="800"
        fontSize="9.5"
        letterSpacing="0.4"
      >
        KILIMO BOOST &amp; CHAMA
      </text>
    </svg>
  );
}

export function StanbicLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.5;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 210 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Stanbic Bank logo"
    >
      <rect width="210" height="64" rx="8" fill="#0033A0" />
      {/* Stanbic Blue Shield / Beacon */}
      <g transform="translate(14, 12)">
        <path
          d="M 10 8 L 30 8 C 30 24, 20 32, 20 32 C 20 32, 10 24, 10 8 Z"
          fill="#0052FF"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <circle cx="20" cy="18" r="4" fill="#FFFFFF" />
      </g>
      <text
        x="58"
        y="33"
        fill="#FFFFFF"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="18"
      >
        Stanbic Bank
      </text>
      <text
        x="59"
        y="48"
        fill="#93C5FD"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9"
        letterSpacing="0.5"
      >
        AGRI-STRUCTURED FINANCE
      </text>
    </svg>
  );
}

export function AfcLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.8;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 230 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Agricultural Finance Corporation logo"
    >
      <rect width="230" height="64" rx="8" fill="#14532D" />
      {/* Official AFC Shield & Wheat Crest */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#166534" stroke="#EAB308" strokeWidth="2" />
        {/* Wheat Stalks */}
        <path
          d="M 12 30 Q 22 14 22 8 Q 22 14 32 30"
          stroke="#EAB308"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="22" cy="12" r="2.5" fill="#EAB308" />
        <circle cx="17" cy="18" r="2" fill="#EAB308" />
        <circle cx="27" cy="18" r="2" fill="#EAB308" />
        {/* Plough / Tractor Silhouette */}
        <path d="M 14 26 L 30 26 L 26 31 L 18 31 Z" fill="#FEF08A" />
      </g>
      <text
        x="64"
        y="30"
        fill="#FEF08A"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="0.8"
      >
        AFC KENYA
      </text>
      <text
        x="65"
        y="43"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="9"
        letterSpacing="0.3"
      >
        AGRICULTURAL FINANCE CORP
      </text>
      <text
        x="65"
        y="54"
        fill="#86EFAC"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Government Concession Loans (8% p.a.)
      </text>
    </svg>
  );
}

// ==========================================
// KENYAN GOVERNMENT AGRICULTURAL SERVICES
// ==========================================

export function KalroLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KALRO logo"
    >
      <rect width="220" height="64" rx="8" fill="#044E29" />
      {/* KALRO Seal with Plant DNA Sprout */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#065F38" stroke="#FACC15" strokeWidth="2" />
        {/* Plant leaf */}
        <path
          d="M 22 34 C 22 22, 12 16, 12 14 C 18 14, 22 20, 22 34 Z"
          fill="#4ADE80"
        />
        <path
          d="M 22 34 C 22 20, 32 14, 32 14 C 26 14, 22 20, 22 34 Z"
          fill="#A3E635"
        />
        <circle cx="22" cy="12" r="3" fill="#FACC15" />
      </g>
      <text
        x="62"
        y="31"
        fill="#FACC15"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="0.8"
      >
        KALRO
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Agric &amp; Livestock Research
      </text>
      <text
        x="63"
        y="55"
        fill="#86EFAC"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Certified Seed &amp; Tech Advisory
      </text>
    </svg>
  );
}

export function KephisLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KEPHIS logo"
    >
      <rect width="220" height="64" rx="8" fill="#064E3B" />
      {/* KEPHIS Shield & Plant Health Badge */}
      <g transform="translate(12, 10)">
        <polygon points="22,3 38,10 38,28 22,41 6,28 6,10" fill="#047857" stroke="#FDE047" strokeWidth="1.8" />
        <path
          d="M 22 30 C 16 26, 14 18, 22 14 C 30 18, 28 26, 22 30 Z"
          fill="#FDE047"
        />
        <line x1="22" y1="14" x2="22" y2="28" stroke="#064E3B" strokeWidth="1.5" />
      </g>
      <text
        x="62"
        y="31"
        fill="#FDE047"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="0.8"
      >
        KEPHIS
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Plant Health Inspectorate
      </text>
      <text
        x="63"
        y="55"
        fill="#A7F3D0"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Phytosanitary &amp; Export Permits
      </text>
    </svg>
  );
}

export function AfaLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.5;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 210 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AFA Kenya logo"
    >
      <rect width="210" height="64" rx="8" fill="#1C1917" />
      {/* AFA Kenya National Flag ribbon badge */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#292524" stroke="#DC2626" strokeWidth="2" />
        <rect x="7" y="16" width="30" height="3" fill="#16A34A" />
        <rect x="7" y="21" width="30" height="3" fill="#DC2626" />
        <rect x="7" y="26" width="30" height="3" fill="#FFFFFF" />
        <circle cx="22" cy="22" r="5" fill="#EAB308" />
      </g>
      <text
        x="62"
        y="31"
        fill="#FBBF24"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="0.8"
      >
        AFA KENYA
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Agric &amp; Food Authority
      </text>
      <text
        x="63"
        y="55"
        fill="#9CA3AF"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Horticulture &amp; Crops Directorate
      </text>
    </svg>
  );
}

export function KdbLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Kenya Dairy Board logo"
    >
      <rect width="220" height="64" rx="8" fill="#0C4A6E" />
      {/* Cow & Milk Droplet Motif */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.8" />
        {/* Milk Droplet */}
        <path
          d="M 22 10 C 22 10, 14 22, 14 27 C 14 31, 17.5 35, 22 35 C 26.5 35, 30 31, 30 27 C 30 22, 22 10, 22 10 Z"
          fill="#FFFFFF"
        />
        {/* Cow head silhouette inside drop */}
        <path
          d="M 18 25 Q 22 23 26 25 L 25 30 Q 22 32 19 30 Z"
          fill="#0C4A6E"
        />
        <circle cx="16" cy="23" r="1.5" fill="#38BDF8" />
        <circle cx="28" cy="23" r="1.5" fill="#38BDF8" />
      </g>
      <text
        x="62"
        y="31"
        fill="#38BDF8"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="18"
        letterSpacing="0.8"
      >
        KDB KENYA
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Kenya Dairy Board
      </text>
      <text
        x="63"
        y="55"
        fill="#BAE6FD"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Milk Aggregation &amp; Licensing
      </text>
    </svg>
  );
}

export function NcpbLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="NCPB logo"
    >
      <rect width="220" height="64" rx="8" fill="#713F12" />
      {/* Silo & Golden Grain Emblem */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#854D0E" stroke="#FEF08A" strokeWidth="2" />
        {/* Silo cylinder & dome */}
        <path d="M 16 16 C 16 12, 28 12, 28 16 L 28 32 L 16 32 Z" fill="#FEF08A" />
        {/* Maize ears */}
        <line x1="12" y1="28" x2="16" y2="22" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="28" x2="28" y2="22" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
      </g>
      <text
        x="62"
        y="31"
        fill="#FEF08A"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="19"
        letterSpacing="0.8"
      >
        NCPB
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Cereals &amp; Produce Board
      </text>
      <text
        x="63"
        y="55"
        fill="#FEF9C3"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Subsidized Fertilizer (KES 2,500)
      </text>
    </svg>
  );
}

export function TeaBoardLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Tea Board of Kenya logo"
    >
      <rect width="220" height="64" rx="8" fill="#14532D" />
      {/* Two Leaves and a Bud motif */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#15803D" stroke="#86EFAC" strokeWidth="1.8" />
        {/* Two leaves */}
        <path
          d="M 22 34 C 22 22, 13 18, 13 14 C 19 14, 22 22, 22 34 Z"
          fill="#4ADE80"
        />
        <path
          d="M 22 34 C 22 22, 31 18, 31 14 C 25 14, 22 22, 22 34 Z"
          fill="#22C55E"
        />
        {/* Center bud */}
        <path d="M 22 26 L 22 10" stroke="#FEF08A" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <text
        x="62"
        y="31"
        fill="#86EFAC"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="0.5"
      >
        TEA BOARD
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Tea Board of Kenya
      </text>
      <text
        x="63"
        y="55"
        fill="#DCFCE7"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        KTDA Smallholder Sector &amp; Auctions
      </text>
    </svg>
  );
}

export function CbkLogo({ className = "", size = 32, width, height }: LogoProps) {
  const w = width || size * 3.6;
  const h = height || size;
  return (
    <svg
      viewBox="0 0 220 64"
      width={w}
      height={h}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Central Bank of Kenya logo"
    >
      <rect width="220" height="64" rx="8" fill="#1E293B" />
      {/* CBK Gold Coin / Lion Crest */}
      <g transform="translate(12, 10)">
        <circle cx="22" cy="22" r="21" fill="#0F172A" stroke="#EAB308" strokeWidth="2" />
        <circle cx="22" cy="22" r="17" stroke="#EAB308" strokeWidth="1" strokeDasharray="3,2" fill="none" />
        {/* Lion Rampant */}
        <path
          d="M 18 16 C 18 14, 26 14, 26 18 C 26 21, 23 23, 23 27 L 27 27 M 19 28 L 25 28"
          stroke="#EAB308"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <text
        x="62"
        y="31"
        fill="#EAB308"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="17"
        letterSpacing="0.8"
      >
        CBK KENYA
      </text>
      <text
        x="63"
        y="44"
        fill="#FFFFFF"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="8.5"
      >
        Central Bank of Kenya
      </text>
      <text
        x="63"
        y="55"
        fill="#94A3B8"
        fontFamily="system-ui, sans-serif"
        fontSize="8"
      >
        Forex Rates &amp; Agri-Monetary Policy
      </text>
    </svg>
  );
}

// Logo helper map
export const PARTNER_LOGOS: Record<string, React.FC<LogoProps>> = {
  safaricom: SafaricomLogo,
  digifarm: DigiFarmLogo,
  airtel: AirtelLogo,
  telkom: TelkomLogo,
  equity: EquityLogo,
  kcb: KcbLogo,
  coop: CoopBankLogo,
  absa: AbsaLogo,
  ncba: NcbaLogo,
  family: FamilyBankLogo,
  stanbic: StanbicLogo,
  afc: AfcLogo,
  kalro: KalroLogo,
  kephis: KephisLogo,
  afa: AfaLogo,
  kdb: KdbLogo,
  ncpb: NcpbLogo,
  teaboard: TeaBoardLogo,
  cbk: CbkLogo,
};
