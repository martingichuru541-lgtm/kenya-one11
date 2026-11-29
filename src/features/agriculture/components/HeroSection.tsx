import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Globe2,
  Building,
  ArrowRight,
  Sparkles,
  FileText,
  CheckCircle2,
  Play,
  Layers,
  Award,
  ChevronRight,
  Compass,
  Image as ImageIcon
} from 'lucide-react';
import { Currency, formatCurrency } from '../utils/formatters';
import { DASHBOARD_METRICS } from '../data/mockData';
import { Globe3D, GlobePartner } from './Globe3D';

interface HeroSectionProps {
  currency: Currency;
  onExploreMarketplace: () => void;
  onPartnerGovernment: () => void;
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
  onOpenMatchingModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currency,
  onExploreMarketplace,
  onPartnerGovernment,
  onOpenProposalModal,
  onOpenMatchingModal
}) => {
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1920&q=85',
      caption: 'Lush High-Altitude Tea Estates & Processing, Kericho & Nandi Highlands'
    },
    {
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1920&q=85',
      caption: 'Geothermally Heated Modern Floriculture Greenhouses, Naivasha'
    },
    {
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1920&q=85',
      caption: 'Direct-Trade Specialty Arabica Coffee Wet-Mills, Kirinyaga & Mount Kenya'
    },
    {
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=85',
      caption: 'Galana-Kulalu Climate-Resilient Center-Pivot Irrigation Infrastructure'
    },
    {
      image: 'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=1920&q=85',
      caption: 'Modern Automated Dairy Cold-Chain & UHT Aseptic Processing Units'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroMode, setHeroMode] = useState<'globe' | 'cinematic'>('globe');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleGlobePartnerSelect = (partner: GlobePartner) => {
    if (partner.id !== 'kenya') {
      onOpenProposalModal(`Bilateral Cooperation - ${partner.name}`, {
        country: partner.name,
        window: partner.partnershipType
      });
    }
  };

  return (
    <section id="overview" className="relative min-h-[94vh] flex flex-col justify-between overflow-hidden bg-[#030816]">
      {/* Background Slideshow with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-30 scale-105 transition-transform duration-[7000ms]' : 'opacity-0 scale-100'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.caption}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Multi-layered Gradients for High Readability and Brand Elegance */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030816] via-[#030816]/90 to-[#030816]/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/25 via-sky-600/10 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 flex-1 flex flex-col justify-center">
        {/* Top Badges & View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06142a]/95 border border-sky-400/40 text-sky-100 text-xs font-semibold backdrop-blur-md shadow-md">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>NATIONAL AGRICULTURAL INVESTMENT GATEWAY</span>
            </div>
            <span className="text-amber-300 font-medium tracking-wide text-xs">
              From Kenya's Farms to Global Opportunity.
            </span>
          </div>

          {/* View Mode Switcher */}
          <div className="inline-flex rounded-lg border border-sky-700/50 bg-[#071630]/80 p-1 text-xs">
            <button
              onClick={() => setHeroMode('globe')}
              className={`px-3 py-1 rounded-md font-semibold flex items-center gap-1.5 transition-all ${
                heroMode === 'globe'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-sky-300 hover:text-white'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Interactive Global Trade Atlas</span>
            </button>
            <button
              onClick={() => setHeroMode('cinematic')}
              className={`px-3 py-1 rounded-md font-semibold flex items-center gap-1.5 transition-all ${
                heroMode === 'cinematic'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-sky-300 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 text-sky-400" />
              <span>Landscape Showcase</span>
            </button>
          </div>
        </div>

        {/* Split Layout: Left Content & Right Interactive 3D Globe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Heading, Vision & CTAs */}
          <div className={heroMode === 'globe' ? 'lg:col-span-6 space-y-4' : 'lg:col-span-12 max-w-4xl space-y-4'}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] font-['Space_Grotesk']">
              Invest in <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-amber-200 to-amber-400">Kenya Agriculture</span>
            </h1>
            <p className="text-lg sm:text-xl text-sky-100 font-medium leading-relaxed">
              Kenya's agricultural opportunities. Global partnerships. Shared prosperity.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Connecting sovereign wealth funds, development finance institutions, international agribusinesses, foreign governments, and private investors with verified agricultural assets, value-addition processing, modern irrigation, and high-margin export corridors.
            </p>

            {/* 5 Clear Direct Action CTAs as required */}
            <div className="pt-2 flex flex-wrap gap-2.5 items-center">
              {/* CTA 1 */}
              <button
                onClick={onOpenMatchingModal}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold text-xs shadow-xl shadow-amber-950/40 border border-amber-300/60 transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                <span>Invest in Kenyan Agriculture</span>
              </button>

              {/* CTA 2 */}
              <button
                onClick={onPartnerGovernment}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#081b38]/90 hover:bg-[#0c2854] text-sky-100 font-semibold text-xs border border-sky-400/40 transition-all hover:border-sky-300"
              >
                <Building className="w-3.5 h-3.5 text-sky-400" />
                <span>Partner with the Government</span>
              </button>

              {/* CTA 3 */}
              <button
                onClick={onExploreMarketplace}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#06142a]/80 hover:bg-[#0a2347] text-sky-200 font-medium text-xs border border-sky-700/40 transition-all"
              >
                <Layers className="w-3.5 h-3.5 text-amber-400" />
                <span>Explore Investment Opportunities</span>
              </button>

              {/* CTA 4 */}
              <button
                onClick={() => onOpenProposalModal('International Partner / DFI')}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-transparent hover:bg-sky-950/40 text-sky-300 hover:text-white font-medium text-xs border border-sky-700/40 transition-all"
              >
                <Globe2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Become an International Partner</span>
              </button>

              {/* CTA 5 */}
              <button
                onClick={() => onOpenProposalModal('Project Sponsor / County')}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-amber-300 hover:text-amber-200 font-medium text-xs transition-colors hover:underline"
              >
                <span>Submit an Agricultural Project</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Transparency & Regulatory Disclaimer Box */}
            <div className="p-3 rounded-xl bg-[#061329]/80 border border-sky-800/40 flex items-start gap-2.5 text-[11px] text-sky-200/80">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-semibold">Institutional Governance Notice:</strong> All listed opportunities are verified by accredited county governments, authorized state corporations, or registered cooperatives. Indicative estimates are strictly segregated from audited independent financial projections.
              </div>
            </div>
          </div>

          {/* Right Column: Three.js 3D Globe Visualization */}
          {heroMode === 'globe' && (
            <div className="lg:col-span-6 w-full">
              <Globe3D
                onSelectPartner={handleGlobePartnerSelect}
                onViewDetails={handleGlobePartnerSelect}
              />
            </div>
          )}
        </div>
      </div>

      {/* Slide Indicators & Metric Ribbon */}
      <div className="relative z-10 border-t border-sky-900/60 bg-[#020612]/95 backdrop-blur-md py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Active slide caption */}
          <div className="flex items-center gap-3 text-xs text-slate-300">
            <span className="font-semibold text-amber-400 uppercase tracking-wider text-[11px]">National Showcase:</span>
            <span className="truncate max-w-md">{slides[currentSlide].caption}</span>
            <div className="flex gap-1.5 ml-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide ? 'w-6 bg-emerald-400' : 'w-2 bg-emerald-800'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Verified Metrics Counter */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full lg:w-auto">
            <div className="text-left">
              <div className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk']">
                {formatCurrency(1840000000, currency)}
              </div>
              <div className="text-[11px] text-emerald-300/80 font-medium">Verified Pipeline (68 Projects)</div>
            </div>

            <div className="text-left">
              <div className="text-xl sm:text-2xl font-bold text-amber-300 font-['Space_Grotesk']">
                28 Nations
              </div>
              <div className="text-[11px] text-emerald-300/80 font-medium">Verified Sovereign Partners</div>
            </div>

            <div className="text-left">
              <div className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk']">
                {formatCurrency(420000000, currency)}
              </div>
              <div className="text-[11px] text-emerald-300/80 font-medium">Signed Bilateral Commitments</div>
            </div>

            <div className="text-left">
              <div className="text-xl sm:text-2xl font-bold text-emerald-400 font-['Space_Grotesk']">
                18,450+
              </div>
              <div className="text-[11px] text-emerald-300/80 font-medium">Youth Employment Target</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
