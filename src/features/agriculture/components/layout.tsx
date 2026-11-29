import { useState, useEffect, createContext, useContext } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowUpRight,
  ArrowRight,
  Sprout,
  Globe2,
  UserRound,
  ShieldCheck,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import { navigation } from "../lib/data";
import { counties } from "../lib/counties";
import { authClient } from "../lib/auth";
import { GlobalFaqDrawer } from "./Faq";
import {
  LiquidScrollProgress,
  LiquidWaterClickEffect,
  LiquidWaterBackground,
  LiquidScrollTopButton,
  LiquidWaveDivider,
  useLiquidScrollReveal,
} from "./LiquidWater";
import { AgriAiAssistantModal } from "./KenyaOneServices";
import { LiveWeatherRadarModal } from "./LiveWeatherEventsEngine";

const Language = createContext({ lang: "EN", setLang: (_lang: string) => {} });
export const useLanguage = () => useContext(Language);

export function ButtonLink({
  href,
  children,
  secondary = false,
  className = "",
  style,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link href={href} className={`button ${secondary ? "secondary" : ""} ${className}`} style={style}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  link,
  href,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  link?: string;
  href?: string;
  dark?: boolean;
}) {
  return (
    <div className={`section-heading ${dark ? "on-dark" : ""}`}>
      <div>
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {link || "Explore more"}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [lang, setLang] = useState("EN");
  const [location, navigate] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [spatialNavOpen, setSpatialNavOpen] = useState(false);
  const [agriAiOpen, setAgriAiOpen] = useState(false);
  const [liveWeatherModalOpen, setLiveWeatherModalOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("Nairobi");

  useLiquidScrollReveal();

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const eatTime = new Intl.DateTimeFormat('en-KE', {
          timeZone: 'Africa/Nairobi',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
          hour12: true
        }).format(now);
        setCurrentTime(eatTime + " EAT");
      } catch {
        setCurrentTime("12:00 PM EAT");
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenu(false);

    const title =
      location === "/"
        ? "Growing Kenya. Feeding the Future."
        : navigation.find(([, href]) => location.startsWith(href))?.[0] ||
          location
            .slice(1)
            .replace(/-/g, " ")
            .replace(/^./, (x) => x.toUpperCase());
    document.title = `${title} | KenyaOne Agriculture`;
  }, [location]);

  useEffect(() => {
    document.documentElement.lang = lang === "SW" ? "sw" : "en";
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { data: session } = authClient.useSession();
  const sw: Record<string, string> = {
    "Farming": "Kilimo",
    "Youth in Agriculture": "Vijana katika Kilimo",
    "Marketplace": "Soko",
    "Government Services": "Huduma za Serikali",
    "Logistics": "Usafirishaji",
    "Finance & Investments": "Fedha na Uwekezaji",
    "Smart Farming": "Kilimo Mahiri",
    "Training & Knowledge": "Mafunzo",
    "Export & Trade": "Biashara ya Kimataifa",
    "Agriculture News": "Habari za Kilimo",
    "AI Tools & Intelligence": "AI ya Kilimo",
  };

  return (
    <Language.Provider value={{ lang, setLang }}>
      <LiquidWaterBackground />
      <LiquidScrollProgress />
      <LiquidWaterClickEffect />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* SINGLE MAIN HEADER WITH INTEGRATED TELEMETRY STRIP */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`} style={{ background: "#04261A", borderBottom: "1px solid rgba(163, 230, 53, 0.25)" }}>
        {/* Compact Telemetry & 47 Counties Selector Strip */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 20px", background: "rgba(2, 38, 26, 0.98)", borderBottom: "1px solid rgba(163, 230, 53, 0.15)", fontSize: "11px", color: "#A7F3D0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", fontWeight: 600, flexWrap: "wrap" }}>
            <span>47 Counties</span>
            <span>·</span>
            <span>5.4M L/Day</span>
            <span>·</span>
            <span>{currentTime || "12:00 PM EAT"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <MapPin size={11} color="#A3E635" />
            <select
              value={selectedCounty}
              onChange={(e) => setSelectedCounty(e.target.value)}
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(163,230,53,0.3)", borderRadius: "6px", color: "#FFFFFF", fontSize: "10.5px", padding: "2px 6px", outline: "none", cursor: "pointer" }}
              aria-label="Select County"
            >
              {counties.map((c) => (
                <option key={c.code} value={c.name} style={{ background: "#04261A" }}>
                  {c.name} County ({c.capital})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="container header-main" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 20px" }}>
          <Link href="/" className="brand" aria-label="KenyaOne Agriculture home" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "#FFFFFF" }}>
            <span className="brand-icon" style={{ background: "rgba(163, 230, 53, 0.2)", padding: "7px", borderRadius: "10px", color: "#A3E635" }}>
              <Sprout size={20} />
            </span>
            <span style={{ fontSize: "14px", fontWeight: 900, letterSpacing: "0.5px" }}>
              AGRICULTURAL GATEWAY
            </span>
          </Link>

          <div className="header-actions" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              className="language-switch"
              onClick={() => setLang(lang === "EN" ? "SW" : "EN")}
              aria-label="Switch language"
              style={{ display: "flex", alignItems: "center", gap: "4px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "6px 10px", color: "#FFFFFF", fontSize: "12px", cursor: "pointer" }}
            >
              <Globe2 size={13} />
              {lang}
            </button>
            <Link href={session ? "/dashboard" : "/sign-in"} className="sign-in" style={{ display: "flex", alignItems: "center", gap: "6px", color: "#E2E8F0", fontSize: "12.5px", fontWeight: 600, textDecoration: "none" }}>
              <UserRound size={14} />
              <span>{session ? "Dashboard" : lang === "EN" ? "Sign in" : "Ingia"}</span>
            </Link>
            <ButtonLink href="/start" className="header-join" style={{ padding: "7px 12px", fontSize: "12px" }}>
              Get started
            </ButtonLink>
            <button
              className="menu-toggle"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu(!menu)}
              style={{ background: "transparent", border: "none", color: "#FFFFFF", cursor: "pointer", display: "none" }}
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Structured 11-Group Navigation Bar */}
        <nav className={`nav-bar ${menu ? "open" : ""}`} aria-label="Main navigation" style={{ background: "rgba(3, 31, 21, 0.99)", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "8px 0" }}>
          <div className="container nav-links" style={{ display: "flex", alignItems: "center", gap: "18px", overflowX: "auto", whiteSpace: "nowrap", padding: "0 20px" }}>
            <Link href="/" className={location === "/" ? "active" : ""} style={{ color: "#FFFFFF", fontSize: "12.5px", fontWeight: 600, textDecoration: "none" }}>
              {lang === "EN" ? "Home" : "Mwanzo"}
            </Link>
            {navigation.map(([name, href]) => {
              const isActive = location.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={isActive ? "active" : ""}
                  style={{ color: "#CBD5E1", fontSize: "12.5px", fontWeight: 600, textDecoration: "none", transition: "color 0.15s ease" }}
                >
                  {lang === "SW" ? sw[name] || name : name}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      <main id="main">{children}</main>

      <LiquidWaveDivider variant="footer" fill="#f7f9f4" />

      <LiquidScrollTopButton />
      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <Link href="/" className="brand">
                <span className="brand-icon">
                  <Sprout size={27} />
                </span>
                <span>
                  KENYA AGRICULTURE<small>G A T E W A Y</small>
                </span>
              </Link>
              <p>
                Growing Kenya. Feeding the World.
                <br />
                Your starting point for a more connected
                <br />
                agricultural future.
              </p>
              <div className="independent">
                <ShieldCheck size={15} />
                Independent. Inclusive. Opportunity-driven.
              </div>
            </div>
            <div>
              <h4>Explore agriculture</h4>
              {navigation.slice(0, 4).map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
            </div>
            <div>
              <h4>Build your future</h4>
              {navigation.slice(4, 9).map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
            </div>
            <div>
              <h4>Helpful links</h4>
              <Link href="/international-standards">USDA &amp; Farm Africa Standards</Link>
              <Link href="/faq">Investment FAQs Directory</Link>
              <Link href="/counties">Explore all 47 counties</Link>
              <Link href="/about">About the gateway</Link>
              <a href="https://kilimo.go.ke/" target="_blank" rel="noreferrer">
                Ministry of Agriculture ↗
              </a>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/terms">Terms of use</Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Kenya Agriculture Gateway</span>
            <span>
              Not an official government website. Official applications open on their authentic
              websites.
            </span>
            <Link href="/about">
              Sources & transparency <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </footer>

      <AgriAiAssistantModal
        isOpen={agriAiOpen}
        onClose={() => setAgriAiOpen(false)}
      />
      <GlobalFaqDrawer />
      <LiveWeatherRadarModal
        isOpen={liveWeatherModalOpen}
        onClose={() => setLiveWeatherModalOpen(false)}
      />
    </Language.Provider>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  image = "/images/hero.jpg",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section
        className="page-hero"
        style={{
          backgroundImage: `linear-gradient(90deg,rgba(4,38,26,.96),rgba(4,38,26,.55)),url(${image})`,
          position: "relative",
        }}
      >
        <div className="container">
          <p className="eyebrow">
            <span />
            {eyebrow}
          </p>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
      </section>
      <LiquidWaveDivider variant="hero-bottom" fill="#ffffff" />
    </>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="notice">
      <ShieldCheck size={19} />
      <span>{children}</span>
    </div>
  );
}
