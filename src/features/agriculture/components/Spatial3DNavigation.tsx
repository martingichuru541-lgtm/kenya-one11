import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import {
  Compass,
  Globe2,
  Sprout,
  Tractor,
  Building2,
  HelpCircle,
  X,
  ArrowUpRight,
  MapPin,
  Banknote,
  Droplets,
  Layers,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Cpu,
  ShieldCheck,
} from "lucide-react";

// ============================================================
// 1. 3D CARD TILT WRAPPER COMPONENT
// Adds real-time 3D physics tilt and dynamic specular light glare
// ============================================================
export function Card3DTilt({
  children,
  className = "",
  style = {},
  maxTilt = 12,
  scale = 1.025,
  glare = true,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxTilt?: number;
  scale?: number;
  glare?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY, isHovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, isHovered: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setTilt((t) => ({ ...t, isHovered: true }))}
      onMouseLeave={handleMouseLeave}
      className={`card-elevation-container transition-all duration-300 ${className}`}
      style={{
        transform: tilt.isHovered ? "translateY(-3px)" : "none",
        boxShadow: tilt.isHovered ? "0 12px 24px -8px rgba(16, 185, 129, 0.15)" : undefined,
        position: "relative",
        ...style,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

// ============================================================
// 2. 3D SCROLL GYROSCOPE ORB
// A 3D compass that rotates along 3 axes according to scroll speed
// ============================================================
export function Scroll3DCompass({
  onOpenNavigator,
}: {
  onOpenNavigator: () => void;
}) {
  const [rotation, setRotation] = useState({ x: 0, y: 0, z: 0 });
  const [scrollDepth, setScrollDepth] = useState(0);
  const lastScrollY = useRef(0);
  const animFrame = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollY.current;
      lastScrollY.current = scrollY;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const depth = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollDepth(Math.round(depth));

      setRotation((prev) => ({
        x: (scrollY * 0.18) % 360,
        y: (scrollY * 0.28) % 360,
        z: (delta * 0.8) % 360,
      }));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      onClick={onOpenNavigator}
      title="Click to open 3D Spatial Navigation Console"
      style={{
        position: "fixed",
        bottom: "82px",
        left: "24px",
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        cursor: "pointer",
        perspective: "600px",
      }}
    >
      {/* 3D Gyroscope Rotating Ring Sphere */}
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1.5px solid rgba(56, 189, 248, 0.6)",
          boxShadow:
            "0 8px 26px rgba(4, 38, 26, 0.18), 0 0 16px rgba(56, 189, 248, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.9)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <Compass size={22} color="#059669" />
      </div>

      {/* Floating 3D Depth Pill */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.94)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1.2px solid rgba(56, 189, 248, 0.4)",
          borderRadius: "20px",
          padding: "5px 12px",
          boxShadow: "0 4px 16px rgba(4, 38, 26, 0.1)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <Layers size={13} color="#059669" />
        <span
          style={{
            fontSize: "10.5px",
            fontWeight: 800,
            fontFamily: "Manrope, sans-serif",
            color: "#073D2B",
            letterSpacing: "0.5px",
          }}
        >
          3D NAV · {scrollDepth}%
        </span>
      </div>
    </div>
  );
}

// ============================================================
// 3. 3D SPATIAL DOCK (FLOATING PERSPECTIVE NAVIGATION ISLAND)
// An Apple-style 3D floating dock with perspective spring hover
// ============================================================
export function Spatial3DDock({
  onOpenFullNavigator,
}: {
  onOpenFullNavigator: () => void;
}) {
  const [location] = useLocation();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const dockItems = [
    { name: "Home", href: "/", icon: Sprout },
    { name: "Sectors", href: "/sectors", icon: Tractor },
    { name: "Counties", href: "/counties", icon: MapPin },
    { name: "3D Invest", href: "/invest", icon: Globe2 },
    { name: "Matchmaker", href: "/matchmaker", icon: Sparkles },
    { name: "Agri-Loans", href: "/finance", icon: Banknote },
    { name: "Marketplace", href: "/marketplace", icon: Building2 },
    { name: "FAQs", href: "/faq", icon: HelpCircle },
  ];

  return (
    <nav
      aria-label="3D Spatial Quick Navigation Dock"
      style={{
        position: "fixed",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 89,
        background: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1.5px solid rgba(56, 189, 248, 0.45)",
        borderRadius: "32px",
        padding: "6px 14px",
        boxShadow:
          "0 14px 40px rgba(4, 38, 26, 0.18), 0 2px 10px rgba(56, 189, 248, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.95)",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        perspective: "800px",
      }}
    >
      {dockItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = location === item.href;
        const isHovered = hoveredIdx === idx;
        const isAdjacent =
          hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;

        const scale = isHovered ? 1.25 : isAdjacent ? 1.12 : 1;
        const translateY = isHovered ? -8 : isAdjacent ? -4 : 0;

        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            title={item.name}
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: isActive
                ? "linear-gradient(135deg, #059669 0%, #064E3B 100%)"
                : isHovered
                ? "rgba(240, 253, 250, 0.95)"
                : "transparent",
              color: isActive ? "#FFFFFF" : isHovered ? "#059669" : "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateY(${translateY}px) scale(${scale}) translateZ(${isHovered ? 20 : 0}px)`,
              transition: "all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)",
              position: "relative",
              border: isHovered ? "1.5px solid rgba(56, 189, 248, 0.6)" : "1.5px solid transparent",
              boxShadow: isHovered
                ? "0 8px 20px rgba(5, 150, 105, 0.25), 0 0 12px rgba(56, 189, 248, 0.4)"
                : "none",
            }}
          >
            <Icon size={19} />
            {/* Active Water Droplet Indicator */}
            {isActive && (
              <span
                style={{
                  position: "absolute",
                  bottom: "-3px",
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "#A3E635",
                  boxShadow: "0 0 6px #A3E635",
                }}
              />
            )}
          </Link>
        );
      })}

      <div
        style={{
          width: "1px",
          height: "24px",
          background: "rgba(56, 189, 248, 0.3)",
          margin: "0 4px",
        }}
      />

      {/* 3D Console Trigger Button */}
      <button
        onClick={onOpenFullNavigator}
        title="Open Full 3D Spatial Navigation Console"
        style={{
          background: "linear-gradient(135deg, #0284C7 0%, #059669 100%)",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "20px",
          padding: "6px 12px",
          fontSize: "11px",
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          gap: "5px",
          cursor: "pointer",
          boxShadow: "0 4px 14px rgba(2, 132, 199, 0.35)",
          transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.06) translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(2, 132, 199, 0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1) translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 14px rgba(2, 132, 199, 0.35)";
        }}
      >
        <Sparkles size={13} color="#A3E635" />
        <span>3D NAV</span>
      </button>
    </nav>
  );
}

// ============================================================
// 4. FULL 3D SPATIAL PERSPECTIVE NAVIGATION CONSOLE (MODAL)
// Displays all Kenyan agribusiness corridors in rich 3D cards
// ============================================================
export function Spatial3DNavigatorModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [, navigate] = useLocation();
  const [selectedHub, setSelectedHub] = useState<string>("sectors");

  const portals = [
    {
      id: "sectors",
      title: "18 Farming Value Chains",
      kicker: "Production & Agro-Husbandry",
      desc: "Dairy zero-grazing, Hass avocado orchards, Arabica coffee, macadamia, and Lake Victoria aquaculture.",
      href: "/sectors",
      color: "#059669",
      icon: Tractor,
      stat: "18 Value Chains",
    },
    {
      id: "invest",
      title: "3D Global Investment Hub",
      kicker: "Bilateral & Foreign Direct Investment",
      desc: "Sovereign G2G trade corridors, public-private partnerships (PPP), and diaspora agribusiness pipelines.",
      href: "/invest",
      color: "#0284C7",
      icon: Globe2,
      stat: "$2.8B Pipeline",
    },
    {
      id: "matchmaker",
      title: "AI Investment Matchmaker",
      kicker: "Quantum Capital Allocation",
      desc: "Interactive tool matching your budget, value chain and risk mandate to verified Kenyan counties and bankable deals.",
      href: "/matchmaker",
      color: "#8B5CF6",
      icon: Sparkles,
      stat: "18% – 34% IRR",
    },
    {
      id: "counties",
      title: "All 47 Counties Explorer",
      kicker: "Soil, Climate & County Geographies",
      desc: "Comprehensive agro-ecological profiling, rainfall records, and high-potential crop matching per county.",
      href: "/counties",
      color: "#16A34A",
      icon: MapPin,
      stat: "47 Counties Active",
    },
    {
      id: "finance",
      title: "Concessional Agri-Finance",
      kicker: "Subsidies & 8% AFC Loans",
      desc: "Agricultural Finance Corporation credit, KCB MobiGrow dairy funding, and Safaricom DigiFarm *283# vouchers.",
      href: "/finance",
      color: "#D97706",
      icon: Banknote,
      stat: "8% P.A. Fixed",
    },
    {
      id: "start",
      title: "Agri-Roadmap Generator",
      kicker: "Farm Budgeting & Planning",
      desc: "Calculate acre requirements, input costs, and export readiness timelines with downloadable AI PDF roadmap.",
      href: "/start",
      color: "#7C3AED",
      icon: Sprout,
      stat: "Full Budget Calculator",
    },
    {
      id: "faq",
      title: "Agribusiness Advisory FAQs",
      kicker: "Verified Regulatory Policies",
      desc: "99-year foreigner land leases, ArdhiSasa digital title searches, and KEPHIS phytosanitary permits.",
      href: "/faq",
      color: "#0D9488",
      icon: HelpCircle,
      stat: "14 Official Directives",
    },
    {
      id: "standards",
      title: "USDA & Farm Africa Standards",
      kicker: "GAP Food Safety & Acorn Carbon",
      desc: "Interactive USDA GAP/GHP 6-module audit, Farm Africa Rabobank Acorn carbon credit monetization, and AMS grain grading.",
      href: "/international-standards",
      color: "#059669",
      icon: ShieldCheck,
      stat: "USDA & Farm Africa",
    },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(3, 26, 17, 0.8)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        perspective: "1400px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "1020px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "linear-gradient(135deg, rgba(255, 255, 255, 0.97) 0%, rgba(240, 253, 250, 0.94) 100%)",
          borderRadius: "20px",
          border: "2px solid rgba(56, 189, 248, 0.5)",
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.35), 0 0 32px rgba(56, 189, 248, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.95)",
          padding: "32px",
          transformStyle: "preserve-3d",
          animation: "modal3DEnter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            borderBottom: "1px solid rgba(56, 189, 248, 0.25)",
            paddingBottom: "20px",
            marginBottom: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: 800,
                color: "#059669",
                letterSpacing: "1px",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Compass size={14} color="#059669" />
              KENYA AGRICULTURE GATEWAY · 3D SPATIAL NAVIGATOR
            </div>
            <h2
              style={{
                fontSize: "26px",
                fontWeight: 900,
                color: "#073D2B",
                margin: "4px 0 0",
              }}
            >
              Navigate All Corridors in 3D Space
            </h2>
            <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
              Select any corridor to fly directly to its dedicated portal and interactive toolset.
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close 3D navigator"
            style={{
              background: "#F1F5F9",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#475569",
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* 3D Perspective Grid of Corridors */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "20px",
            perspective: "1000px",
          }}
        >
          {portals.map((p) => {
            const Icon = p.icon;
            return (
              <Card3DTilt key={p.id} maxTilt={10} scale={1.03}>
                <div
                  onClick={() => {
                    navigate(p.href);
                    onClose();
                  }}
                  style={{
                    background: "#FFFFFF",
                    border: "1.5px solid rgba(56, 189, 248, 0.3)",
                    borderRadius: "14px",
                    padding: "22px",
                    cursor: "pointer",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 8px 24px rgba(4, 38, 26, 0.06)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = p.color;
                    e.currentTarget.style.boxShadow = `0 14px 32px rgba(4, 38, 26, 0.12), 0 0 16px ${p.color}33`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(56, 189, 248, 0.3)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(4, 38, 26, 0.06)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: `${p.color}15`,
                        color: p.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 800,
                        padding: "3px 8px",
                        borderRadius: "12px",
                        background: "#F1F5F9",
                        color: "#0F172A",
                      }}
                    >
                      {p.stat}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: "9.5px",
                      fontWeight: 700,
                      color: p.color,
                      letterSpacing: "0.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.kicker}
                  </span>
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: 800,
                      color: "#073D2B",
                      margin: "2px 0 6px",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "11.5px",
                      color: "#64748B",
                      lineHeight: 1.5,
                      margin: "0 0 16px",
                      flex: 1,
                    }}
                  >
                    {p.desc}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: p.color,
                      marginTop: "auto",
                    }}
                  >
                    <span>Launch Portal</span>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              </Card3DTilt>
            );
          })}
        </div>
      </div>
    </div>
  );
}
