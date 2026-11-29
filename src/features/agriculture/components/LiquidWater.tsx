import React, { useEffect, useState, useRef, useCallback } from "react";
import { ArrowUp, Droplets, Waves, Droplet, Sparkles, RefreshCw, Volume2, VolumeX, SlidersHorizontal, Check, X } from "lucide-react";

export type WaterTheme = "rift-valley" | "mt-kenya" | "tana-basin" | "bioluminescent";

// ============================================================
// 1. LIQUID WATER CANVAS BACKGROUND (RIVER CAUSTICS & BUBBLES)
// Renders gentle, flowing water caustics and buoyant rising bubbles
// ============================================================
export function LiquidWaterBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [theme, setTheme] = useState<WaterTheme>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("kenya-water-theme") as WaterTheme) || "rift-valley";
    }
    return "rift-valley";
  });

  useEffect(() => {
    const handleThemeChange = (e: CustomEvent<WaterTheme>) => {
      if (e.detail) setTheme(e.detail);
    };
    window.addEventListener("water-theme-changed" as any, handleThemeChange);
    return () => window.removeEventListener("water-theme-changed" as any, handleThemeChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Micro-bubbles rising through water
    const bubbleCount = Math.min(32, Math.floor(width / 50));
    const bubbles = Array.from({ length: bubbleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 3.5 + 1.2,
      speed: Math.random() * 0.7 + 0.35,
      drift: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.35 + 0.15,
      pulse: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    const render = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Color paletting based on current active water theme
      let c1 = "rgba(56, 189, 248, 0.06)";
      let c2 = "rgba(5, 150, 105, 0.035)";
      let c3 = "rgba(163, 230, 53, 0.04)";
      let bubbleColor = "56, 189, 248";

      if (theme === "mt-kenya") {
        c1 = "rgba(186, 230, 253, 0.08)";
        c2 = "rgba(14, 165, 233, 0.05)";
        c3 = "rgba(224, 242, 254, 0.04)";
        bubbleColor = "14, 165, 233";
      } else if (theme === "tana-basin") {
        c1 = "rgba(16, 185, 129, 0.07)";
        c2 = "rgba(4, 120, 87, 0.04)";
        c3 = "rgba(163, 230, 53, 0.05)";
        bubbleColor = "16, 185, 129";
      } else if (theme === "bioluminescent") {
        c1 = "rgba(6, 182, 212, 0.09)";
        c2 = "rgba(99, 102, 241, 0.05)";
        c3 = "rgba(59, 130, 246, 0.06)";
        bubbleColor = "6, 182, 212";
      }

      // 1. Gentle Ambient Liquid Caustics (Soft cyan-emerald waves)
      const grad1 = ctx.createRadialGradient(
        width * 0.2 + Math.sin(t * 0.7) * 80,
        height * 0.3 + Math.cos(t * 0.5) * 60,
        40,
        width * 0.2,
        height * 0.3,
        width * 0.6
      );
      grad1.addColorStop(0, c1);
      grad1.addColorStop(0.5, c2);
      grad1.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const grad2 = ctx.createRadialGradient(
        width * 0.8 + Math.cos(t * 0.6) * 90,
        height * 0.7 + Math.sin(t * 0.8) * 70,
        50,
        width * 0.8,
        height * 0.7,
        width * 0.65
      );
      grad2.addColorStop(0, c3);
      grad2.addColorStop(0.6, c1);
      grad2.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 2. Rising Water Droplets / Micro-bubbles
      bubbles.forEach((b) => {
        b.y -= b.speed;
        b.x += Math.sin(t + b.pulse) * 0.45;
        if (b.y < -10) {
          b.y = height + 10;
          b.x = Math.random() * width;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${bubbleColor}, ${b.alpha * 0.6})`;
        ctx.fill();

        // Highlight ring on bubble
        ctx.strokeStyle = `rgba(255, 255, 255, ${b.alpha * 0.85})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Inner glare dot
        ctx.beginPath();
        ctx.arc(b.x - b.radius * 0.35, b.y - b.radius * 0.35, b.radius * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.95})`;
        ctx.fill();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: -1,
        opacity: 0.95,
      }}
      aria-hidden="true"
    />
  );
}

// ============================================================
// 2. LIQUID WATER POINTER TRAIL (WATER STREAM WAKE)
// Creates a translucent water droplet wake as user moves cursor
// ============================================================
export function LiquidCursorStream() {
  const [drops, setDrops] = useState<
    Array<{ id: number; x: number; y: number; r: number }>
  >([]);
  const lastTime = useRef(0);
  const dropId = useRef(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const now = performance.now();
      // Throttle drop creation to every 45ms for buttery smoothness
      if (now - lastTime.current < 45) return;
      lastTime.current = now;

      const id = dropId.current++;
      const x = e.clientX;
      const y = e.clientY;
      const r = Math.random() * 8 + 6;

      setDrops((prev) => [...prev.slice(-14), { id, x, y, r }]);

      setTimeout(() => {
        setDrops((prev) => prev.filter((d) => d.id !== id));
      }, 550);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9998,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      {drops.map((d) => (
        <span
          key={d.id}
          style={{
            position: "absolute",
            left: `${d.x}px`,
            top: `${d.y}px`,
            width: `${d.r}px`,
            height: `${d.r}px`,
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(163, 230, 53, 0.2) 60%, transparent 100%)",
            boxShadow:
              "0 0 10px rgba(56, 189, 248, 0.5), inset 0 0 4px rgba(255, 255, 255, 0.9)",
            border: "0.8px solid rgba(255, 255, 255, 0.7)",
            animation: "liquidWakeFade 0.55s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      ))}
    </div>
  );
}

// ============================================================
// 3. LIQUID WATER CLICK RIPPLE EFFECT ENGINE
// Multi-ring organic ripples with water droplet splash
// ============================================================
export function LiquidWaterClickEffect() {
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number; size: number }>
  >([]);

  useEffect(() => {
    let nextId = 0;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT"
      ) {
        return;
      }

      const id = nextId++;
      const x = e.clientX;
      const y = e.clientY;
      const size = Math.floor(Math.random() * 40) + 140;

      setRipples((prev) => [...prev.slice(-10), { id, x, y, size }]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 900);
    };

    window.addEventListener("pointerdown", handleClick, { passive: true });
    return () => window.removeEventListener("pointerdown", handleClick);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      {ripples.map((r) => (
        <React.Fragment key={r.id}>
          {/* Main Wave Ring */}
          <span
            style={{
              position: "absolute",
              left: `${r.x}px`,
              top: `${r.y}px`,
              width: `${r.size}px`,
              height: `${r.size}px`,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              border: "2px solid rgba(56, 189, 248, 0.8)",
              background:
                "radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(163, 230, 53, 0.14) 40%, rgba(5, 150, 105, 0.05) 70%, transparent 100%)",
              boxShadow:
                "0 0 20px rgba(56, 189, 248, 0.6), inset 0 0 10px rgba(255, 255, 255, 0.9)",
              animation: "liquidRippleExpand 0.9s cubic-bezier(0.12, 0.8, 0.22, 1) forwards",
              pointerEvents: "none",
            }}
          />
          {/* Secondary Concentric Wave Ring */}
          <span
            style={{
              position: "absolute",
              left: `${r.x}px`,
              top: `${r.y}px`,
              width: `${r.size * 0.6}px`,
              height: `${r.size * 0.6}px`,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              border: "1.5px solid rgba(163, 230, 53, 0.75)",
              animation: "liquidRippleExpand 0.9s 0.12s cubic-bezier(0.12, 0.8, 0.22, 1) forwards",
              pointerEvents: "none",
            }}
          />
        </React.Fragment>
      ))}
    </div>
  );
}

// ============================================================
// 4. LIQUID WATER SCROLL READING PROGRESS BAR (TOP STREAM)
// Shimmering fluid stream indicating reading / scroll depth
// ============================================================
export function LiquidScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPercent(0);
        return;
      }
      const scrolled = (window.scrollY / docHeight) * 100;
      setScrollPercent(Math.min(100, Math.max(0, scrolled)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "4px",
        zIndex: 1000,
        pointerEvents: "none",
        background: "rgba(7, 61, 43, 0.2)",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          height: "100%",
          width: `${scrollPercent}%`,
          background:
            "linear-gradient(90deg, #38BDF8 0%, #00A651 30%, #A3E635 60%, #38BDF8 100%)",
          backgroundSize: "200% 100%",
          animation: "liquidFlow 2.4s linear infinite",
          boxShadow:
            "0 0 12px rgba(56, 189, 248, 0.9), 0 0 24px rgba(163, 230, 53, 0.6)",
          transition: "width 0.08s ease-out",
          position: "relative",
        }}
      >
        {scrollPercent > 1 && (
          <div
            style={{
              position: "absolute",
              right: "-5px",
              top: "-3px",
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              background: "#FFFFFF",
              boxShadow: "0 0 10px #38BDF8, 0 0 18px #A3E635",
            }}
          />
        )}
      </div>
    </div>
  );
}

// ============================================================
// 5. LIQUID WATER SCROLL-TO-TOP BUTTON WITH PROGRESS RING
// ============================================================
export function LiquidScrollTopButton() {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setPercent(Math.round(pct));
      setVisible(scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <button
      onClick={scrollToTop}
      aria-label={`Scroll to top (${percent}% read)`}
      title={`Back to top (${percent}%)`}
      style={{
        position: "fixed",
        bottom: "82px",
        right: "24px",
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        background: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        border: "1.5px solid rgba(56, 189, 248, 0.55)",
        boxShadow:
          "0 8px 26px rgba(4, 38, 26, 0.18), 0 2px 8px rgba(56, 189, 248, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.9)",
        color: "#073D2B",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        zIndex: 90,
        transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-3px) scale(1.06)";
        e.currentTarget.style.boxShadow =
          "0 14px 32px rgba(5, 150, 105, 0.3), 0 0 18px rgba(56, 189, 248, 0.55)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow =
          "0 8px 26px rgba(4, 38, 26, 0.18), 0 2px 8px rgba(56, 189, 248, 0.3), inset 0 1px 2px rgba(255, 255, 255, 0.9)";
      }}
    >
      <svg
        width="52"
        height="52"
        viewBox="0 0 52 52"
        style={{
          position: "absolute",
          inset: 0,
          transform: "rotate(-90deg)",
        }}
      >
        <circle
          cx="26"
          cy="26"
          r={radius}
          stroke="rgba(56, 189, 248, 0.2)"
          strokeWidth="3.2"
          fill="none"
        />
        <circle
          cx="26"
          cy="26"
          r={radius}
          stroke="#059669"
          strokeWidth="3.2"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.1s ease" }}
        />
      </svg>

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1px",
        }}
      >
        <ArrowUp size={16} color="#059669" strokeWidth={2.8} />
        <span
          style={{
            fontSize: "8.5px",
            fontWeight: 800,
            fontFamily: "Manrope, sans-serif",
            color: "#073D2B",
            lineHeight: 1,
          }}
        >
          {percent}%
        </span>
      </div>
    </button>
  );
}

// ============================================================
// 6. ORGANIC LIQUID WATER WAVE DIVIDERS (SVG)
// Flowing multi-layered waves with cyan & emerald water currents
// ============================================================
export function LiquidWaveDivider({
  variant = "hero-bottom",
  fill = "#F7F9F6",
  flip = false,
}: {
  variant?: "hero-bottom" | "section" | "footer";
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        lineHeight: 0,
        position: "relative",
        transform: flip ? "rotate(180deg)" : "none",
        marginTop: flip ? "-1px" : 0,
        marginBottom: flip ? 0 : "-1px",
        zIndex: 5,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{
          width: "100%",
          height: variant === "footer" ? "80px" : "65px",
          display: "block",
        }}
      >
        {/* Animated deep water wave */}
        <path
          d="M0 30C240 60 480 10 720 40C960 70 1200 15 1440 45V90H0V30Z"
          fill="rgba(56, 189, 248, 0.22)"
        />
        {/* Mid River Current */}
        <path
          d="M0 45C220 18 460 62 720 28C980 -5 1220 52 1440 25V90H0V45Z"
          fill="rgba(5, 150, 105, 0.16)"
        />
        {/* Aqua Shimmer Layer */}
        <path
          d="M0 56C190 35 390 70 650 42C910 14 1150 58 1440 36V90H0V56Z"
          fill="rgba(163, 230, 53, 0.14)"
        />
        {/* Foreground Solid Wave */}
        <path
          d="M0 64C200 42 420 74 680 48C940 22 1180 62 1440 44V90H0V64Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

// ============================================================
// 7. LIQUID WATER SPLASH WAVE ANIMATION TRIGGER
// A full-screen organic water surge triggered on demand
// ============================================================
export function LiquidWaveSurgeTrigger({
  trigger,
  onComplete,
}: {
  trigger: boolean;
  onComplete?: () => void;
}) {
  useEffect(() => {
    if (trigger) {
      const timer = setTimeout(() => {
        onComplete?.();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [trigger, onComplete]);

  if (!trigger) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9995,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.25) 0%, rgba(5, 150, 105, 0.15) 50%, transparent 80%)",
          animation: "liquidSurgeFade 1.2s ease-out forwards",
        }}
      />
      <svg
        viewBox="0 0 1440 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "50vh",
          animation: "liquidWaveSurgeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        }}
      >
        <path
          d="M0 100C300 180 600 40 900 120C1200 200 1350 80 1440 140V300H0V100Z"
          fill="rgba(56, 189, 248, 0.35)"
        />
        <path
          d="M0 150C250 80 550 220 850 140C1150 60 1320 180 1440 160V300H0V150Z"
          fill="rgba(5, 150, 105, 0.25)"
        />
      </svg>
    </div>
  );
}

// ============================================================
// 8. LIQUID WATER ATMOSPHERE FLOATING CONTROLLER WIDGET
// Lets the user experience, customize water theme, and toggle sound
// ============================================================
export function LiquidAtmosphereWidget() {
  const [surging, setSurging] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<WaterTheme>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("kenya-water-theme") as WaterTheme) || "rift-valley";
    }
    return "rift-valley";
  });
  const [soundPlaying, setSoundPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const triggerSplash = () => {
    setSurging(true);
  };

  const changeTheme = (theme: WaterTheme) => {
    setActiveTheme(theme);
    localStorage.setItem("kenya-water-theme", theme);
    window.dispatchEvent(new CustomEvent("water-theme-changed", { detail: theme }));
  };

  // Synthesize peaceful water trickling sound purely using Web Audio API
  const toggleWaterSound = () => {
    if (soundPlaying) {
      if (gainNodeRef.current && audioContextRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioContextRef.current.currentTime, 0.2);
        setTimeout(() => {
          audioContextRef.current?.suspend();
          setSoundPlaying(false);
        }, 300);
      }
      return;
    }

    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        // White noise buffer for water ripple synthesis
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // High-Q resonant bandpass filter simulating stream trickle
        const bandpass = ctx.createBiquadFilter();
        bandpass.type = "bandpass";
        bandpass.frequency.value = 520;
        bandpass.Q.value = 3.2;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.045, ctx.currentTime);
        gainNodeRef.current = gainNode;

        whiteNoise.connect(bandpass);
        bandpass.connect(gainNode);
        gainNode.connect(ctx.destination);
        whiteNoise.start();
      } else {
        audioContextRef.current.resume();
        if (gainNodeRef.current) {
          gainNodeRef.current.gain.setTargetAtTime(0.045, audioContextRef.current.currentTime, 0.2);
        }
      }
      setSoundPlaying(true);
    } catch {
      // Audio autoplay policy fallback
    }
  };

  return (
    <>
      <LiquidWaveSurgeTrigger trigger={surging} onComplete={() => setSurging(false)} />

      {/* Floating Liquid Controls Bar */}
      <div
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 88,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {/* Atmosphere Panel Trigger */}
        <button
          onClick={() => setPanelOpen(!panelOpen)}
          title="Customize Liquid Water Theme & River Atmosphere"
          style={{
            background: "rgba(255, 255, 255, 0.94)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.5px solid rgba(56, 189, 248, 0.5)",
            boxShadow:
              "0 8px 24px rgba(4, 38, 26, 0.14), 0 2px 8px rgba(56, 189, 248, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.9)",
            borderRadius: "24px",
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#034E32",
            cursor: "pointer",
            transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <SlidersHorizontal size={13} color="#0284C7" />
          <span className="hidden sm:inline">Water Atmosphere</span>
        </button>

        {/* Ambient Water Sound Toggle */}
        <button
          onClick={toggleWaterSound}
          title={soundPlaying ? "Mute peaceful river audio" : "Play peaceful river audio (Web Audio)"}
          style={{
            background: soundPlaying ? "rgba(14, 165, 233, 0.2)" : "rgba(255, 255, 255, 0.94)",
            backdropFilter: "blur(14px)",
            border: soundPlaying ? "1.5px solid #0284C7" : "1.5px solid rgba(56, 189, 248, 0.5)",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: soundPlaying ? "#0284C7" : "#64748B",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          {soundPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>

        {/* Liquid Water Surge Trigger */}
        <button
          onClick={triggerSplash}
          title="Click to trigger a fresh water surge across the website"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(240, 249, 255, 0.9))",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1.5px solid rgba(56, 189, 248, 0.6)",
            boxShadow:
              "0 8px 24px rgba(4, 38, 26, 0.14), 0 2px 8px rgba(56, 189, 248, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.9)",
            borderRadius: "24px",
            padding: "8px 14px",
            display: "flex",
            alignItems: "center",
            gap: "7px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#073D2B",
            cursor: "pointer",
            transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px) scale(1.04)";
            e.currentTarget.style.boxShadow =
              "0 12px 28px rgba(5, 150, 105, 0.22), 0 0 16px rgba(56, 189, 248, 0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow =
              "0 8px 24px rgba(4, 38, 26, 0.14), 0 2px 8px rgba(56, 189, 248, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.9)";
          }}
        >
          <Droplet size={14} color="#0284C7" fill="#38BDF8" />
          <span>Water Surge</span>
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#38BDF8",
              boxShadow: "0 0 6px #38BDF8",
              display: "inline-block",
            }}
          />
        </button>
      </div>

      {/* Expandable Atmosphere Config Panel */}
      {panelOpen && (
        <div
          className="liquid-glass-card"
          style={{
            position: "fixed",
            bottom: "74px",
            right: "24px",
            width: "310px",
            background: "rgba(255, 255, 255, 0.96)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1.5px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "20px",
            padding: "20px",
            boxShadow: "0 20px 45px rgba(4, 38, 26, 0.22), 0 4px 14px rgba(56, 189, 248, 0.25)",
            zIndex: 89,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Waves size={15} color="#0284C7" />
              <strong style={{ fontSize: "13px", color: "#034E32" }}>Water Atmosphere</strong>
            </div>
            <button
              onClick={() => setPanelOpen(false)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8" }}
            >
              <X size={15} />
            </button>
          </div>

          <p style={{ fontSize: "11px", color: "#64748B", margin: "0 0 14px", lineHeight: 1.4 }}>
            Choose your Kenyan hydrological caustics ambiance across all pages:
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "16px" }}>
            {[
              { id: "rift-valley", name: "Rift Valley Turquoise", desc: "Lake Naivasha & Nakuru" },
              { id: "mt-kenya", name: "Mount Kenya Glacier", desc: "Highland pristine springs" },
              { id: "tana-basin", name: "Tana Basin Emerald", desc: "Mwea & coastal river flow" },
              { id: "bioluminescent", name: "Bioluminescent Cyan", desc: "Night deep water glow" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => changeTheme(t.id as WaterTheme)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 10px",
                  borderRadius: "10px",
                  border: activeTheme === t.id ? "1.5px solid #0284C7" : "1px solid #E2E8F0",
                  background: activeTheme === t.id ? "rgba(14, 165, 233, 0.12)" : "#FFFFFF",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.15s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: "11.5px", fontWeight: 700, color: activeTheme === t.id ? "#034E32" : "#334155" }}>
                    {t.name}
                  </div>
                  <div style={{ fontSize: "9.5px", color: "#64748B" }}>{t.desc}</div>
                </div>
                {activeTheme === t.id && <Check size={14} color="#0284C7" />}
              </button>
            ))}
          </div>

          <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "#475569", fontWeight: 600 }}>Soothing River Audio:</span>
            <button
              onClick={toggleWaterSound}
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: soundPlaying ? "#0284C7" : "#64748B",
                background: soundPlaying ? "rgba(14, 165, 233, 0.15)" : "#F1F5F9",
                border: "none",
                borderRadius: "8px",
                padding: "4px 10px",
                cursor: "pointer",
              }}
            >
              {soundPlaying ? "Playing" : "Muted"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================
// 9. SMOOTH SCROLL REVEAL OBSERVER HOOK
// ============================================================
export function useLiquidScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const elements = document.querySelectorAll(
      ".reveal-on-scroll, .section, .intelligence-card, .product-card, .sector-card, .resource-card, .finance-card"
    );
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);
}
