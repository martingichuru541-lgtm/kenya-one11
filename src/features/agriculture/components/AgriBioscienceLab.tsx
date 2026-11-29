import React, { useState } from "react";
import { Link } from "wouter";
import {
  Dna,
  Bug,
  Microscope,
  Leaf,
  Layers,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Atom,
  RotateCw,
  Sparkles,
  Search,
} from "lucide-react";

interface GeneItem {
  id: string;
  name: string;
  crop: string;
  uniprot: string;
  pdbId: string;
  ncbiId: string;
  role: string;
  kenyaContext: string;
  sequenceSnippet: string;
  plddtScore: number;
  helixCount: number;
  sheetCount: number;
}

const CROP_GENOME_DATABASE: GeneItem[] = [
  {
    id: "zmnac111",
    name: "ZmNAC111 Transcription Factor",
    crop: "Zea mays (Maize)",
    uniprot: "Q9SL12",
    pdbId: "6K30",
    ncbiId: "NM_001155365",
    role: "Drought tolerance regulator & stomatal closure modulator",
    kenyaContext:
      "Selected by KALRO and CIMMYT in the Water Efficient Maize for Africa (WEMA) project to boost smallholder yield by 28% during short-rain dry spells in Machakos and Kitui.",
    sequenceSnippet:
      "MGNSVAKVRR GKGKKGSPED DEWVCRVRRS LKPGKVFVAL KKEGVEYVCE ERFLNDPVVE YLKKHKMKLN TPLGAK",
    plddtScore: 92.4,
    helixCount: 5,
    sheetCount: 7,
  },
  {
    id: "xa21",
    name: "SH3 / Xa21 Receptor-Like Kinase",
    crop: "Coffea arabica & Oryza sativa",
    uniprot: "P50082",
    pdbId: "5GSX",
    ncbiId: "U37133",
    role: "Pathogen recognition & Coffee Leaf Rust (Hemileia vastatrix) immunity",
    kenyaContext:
      "Bred into Kenyan varieties (Ruiru 11 and Batian) to provide broad-spectrum resistance against coffee berry disease and rust without requiring copper fungicides.",
    sequenceSnippet:
      "MGDLKAWLFY LLSSLISCSL GDTCSDNGIC VSDYNSTTCS GCGTYSDGTT CSVTCSDGNL CLTSNSTTCS GCGTY",
    plddtScore: 89.1,
    helixCount: 8,
    sheetCount: 12,
  },
  {
    id: "nifh",
    name: "NifH Nitrogenase Fe Protein",
    crop: "Rhizobium leguminosarum (Pulses & Beans)",
    uniprot: "P00459",
    pdbId: "1N2C",
    ncbiId: "X07493",
    role: "Biological Nitrogen Fixation (dinitrogen reduction into bioavailable ammonia)",
    kenyaContext:
      "Active ingredient in KALRO's BIOFIX bio-fertilizer inoculant produced at the University of Nairobi MIRCEN lab, substituting 50kg/ha of chemical nitrogen fertilizers.",
    sequenceSnippet:
      "MRAVTVVGGC GPAGLMAART LSAEGYDVTV LEKNDHVGGA AWVEEETGKN FPKEIDIVAA TDVEKARKEL TGEGF",
    plddtScore: 94.8,
    helixCount: 9,
    sheetCount: 14,
  },
  {
    id: "cry1ac-r",
    name: "Sf-Cadherin Cry1Ac Receptor",
    crop: "Spodoptera frugiperda (Fall Armyworm)",
    uniprot: "A0A2I0BL48",
    pdbId: "7W1N",
    ncbiId: "KY486445",
    role: "Entomopathogenic endotoxin binding site for biological pest control",
    kenyaContext:
      "Key genetic marker monitored by KEPHIS and CABI across Western Kenya to survey natural susceptibility to biological Bt sprays and parasitoid wasp biocontrol.",
    sequenceSnippet:
      "MTTVIASVLV LAALCAGQAA PNTVTIQVPD NVSVGTEVRL RCDATSTPPR VIWERDGEPL PNDKVTVTND NKLRL",
    plddtScore: 86.5,
    helixCount: 6,
    sheetCount: 10,
  },
];

const BIOCONTROL_AGENTS = [
  {
    agent: "Trichogramma chilonis (Micro-Wasps)",
    target: "Fall Armyworm (Spodoptera frugiperda) Eggs",
    mechanism: "Endoparasitoid females oviposit inside pest eggs, arresting caterpillar emergence before crop feeding starts.",
    efficacy: "78% - 85% reduction in pesticide applications in maize fields.",
    availability: "Kenya Biologics & Real IPM Kenya (Thika).",
  },
  {
    agent: "Beauveria bassiana (Entomopathogenic Fungi)",
    target: "Coffee Berry Borer (Hypothenemus hampei)",
    mechanism: "Fungal conidia germinate on insect cuticle, penetrate the hemocoel, and release beauvericin destruxins.",
    efficacy: "Controls up to 82% of adult borer beetles during flowering.",
    availability: "Registered by Pest Control Products Board (PCPB).",
  },
  {
    agent: "Trichoderma harzianum (Antagonistic Microbe)",
    target: "Avocado Root Rot (Phytophthora cinnamomi)",
    mechanism: "Produces chitinases and colonizes root rhizosphere, physically shielding feeder roots from oomycete spores.",
    efficacy: "Reduces root lesion index by 65% in volcanic highland soils.",
    availability: "Distributed via agricultural cooperatives in Murang'a and Meru.",
  },
  {
    agent: "Encarsia formosa (Parasitoid Wasp)",
    target: "Greenhouse Whitefly (Trialeurodes vaporariorum)",
    mechanism: "Parasitizes nymph scales in cut-flower and export tomato greenhouses in Naivasha.",
    efficacy: "Maintains zero chemical residue for strict EU MRL compliance.",
    availability: "Dudutech Kenya (Naivasha).",
  },
];

export function AgriBioscienceLab() {
  const [selectedGene, setSelectedGene] = useState<GeneItem>(CROP_GENOME_DATABASE[0]);
  const [colorMode, setColorMode] = useState<"plddt" | "secondary" | "rainbow">("plddt");
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeTab, setActiveTab] = useState<"structure" | "biocontrol" | "metagenomics">("structure");
  const [activeHelixIndex, setActiveHelixIndex] = useState<number | null>(null);

  // Metagenomics Interactive Calculator State
  const [soilType, setSoilType] = useState("volcanic");
  const [organicCarbon, setOrganicCarbon] = useState(2.8);
  const [mycorrhizalCol, setMycorrhizalCol] = useState(55);
  const [soilPh, setSoilPh] = useState(6.2);

  // 2D Molecular Conformation Color Helper
  const getResidueColor = (idx: number, isHelix: boolean) => {
    if (colorMode === "plddt") {
      if (selectedGene.plddtScore > 90) return "#1e3a8a";
      if (selectedGene.plddtScore > 70) return "#0284c7";
      if (selectedGene.plddtScore > 50) return "#eab308";
      return "#ea580c";
    } else if (colorMode === "secondary") {
      return isHelix ? "#0ea5e9" : "#eab308";
    } else {
      const hue = (idx / Math.max(1, selectedGene.helixCount + selectedGene.sheetCount)) * 280;
      return `hsl(${hue}, 85%, 55%)`;
    }
  };

  // Soil Quality Index (SQI) Metagenomic Formula
  const calculateSqi = () => {
    const phFactor = Math.max(0, 1 - Math.abs(soilPh - 6.5) * 0.25);
    const carbonFactor = Math.min(1.0, organicCarbon / 3.5);
    const mycorrhizalFactor = mycorrhizalCol / 100;
    const score = (phFactor * 0.35 + carbonFactor * 0.35 + mycorrhizalFactor * 0.3) * 100;
    return Math.round(score);
  };

  const sqiScore = calculateSqi();

  return (
    <div className="py-12 bg-slate-950 text-slate-100 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center gap-2 text-xs text-emerald-400 mb-4">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight size={12} />
          <Link href="/knowledge" className="hover:underline">Knowledge &amp; Research</Link>
          <ChevronRight size={12} />
          <span className="text-slate-300 font-semibold">Agricultural Bioscience &amp; Crop Genomics Lab</span>
        </div>

        {/* Header Hero */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-emerald-900/40">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Dna size={14} />
              <span>KALRO-Aligned Molecular Agriscience</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              Crop Bioscience &amp; Genomics Laboratory
            </h1>
            <p className="mt-2 text-slate-300 text-sm md:text-base max-w-3xl leading-relaxed">
              Explore drought-tolerant gene markers, AlphaFold structural conformations, biological pest control mechanisms, and rhizosphere soil metagenomics driving climate-resilient agriculture across Kenya.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/game"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-400 hover:to-lime-400 text-slate-950 font-bold text-xs tracking-wide shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
            >
              <span>Launch Shamba Simulator</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-8 mb-6 border-b border-slate-800">
          <button
            onClick={() => setActiveTab("structure")}
            className={`flex items-center gap-2 px-5 py-3 font-semibold text-sm transition-all border-b-2 ${
              activeTab === "structure"
                ? "border-emerald-400 text-emerald-400 bg-emerald-950/20"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Microscope size={16} />
            <span>Genomics &amp; Protein Explorer</span>
          </button>
          <button
            onClick={() => setActiveTab("biocontrol")}
            className={`flex items-center gap-2 px-5 py-3 font-semibold text-sm transition-all border-b-2 ${
              activeTab === "biocontrol"
                ? "border-emerald-400 text-emerald-400 bg-emerald-950/20"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Bug size={16} />
            <span>Biological Pest Control Matrix</span>
          </button>
          <button
            onClick={() => setActiveTab("metagenomics")}
            className={`flex items-center gap-2 px-5 py-3 font-semibold text-sm transition-all border-b-2 ${
              activeTab === "metagenomics"
                ? "border-emerald-400 text-emerald-400 bg-emerald-950/20"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Leaf size={16} />
            <span>Rhizosphere Soil Metagenomics</span>
          </button>
        </div>

        {/* ================= TAB 1: GENOMICS & PROTEIN EXPLORER ================= */}
        {activeTab === "structure" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 4 Cols: Gene Selector & Sequence Data */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Select Agronomic Gene Target:
                </h3>
                <div className="space-y-2">
                  {CROP_GENOME_DATABASE.map((gene) => (
                    <button
                      key={gene.id}
                      onClick={() => setSelectedGene(gene)}
                      className={`w-full p-3 rounded-xl text-left transition-all border ${
                        selectedGene.id === gene.id
                          ? "bg-emerald-950/60 border-emerald-500/60 text-white shadow-md shadow-emerald-950"
                          : "bg-slate-950/50 border-slate-800 text-slate-300 hover:bg-slate-800/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-emerald-300">{gene.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                          {gene.crop}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-1">{gene.role}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Target Deep Dive */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-4">
                <div>
                  <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider block">Kenyan Application &amp; KALRO Context</span>
                  <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                    {selectedGene.kenyaContext}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">UniProtKB</span>
                    <a
                      href={`https://www.uniprot.org/uniprotkb/${selectedGene.uniprot}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-emerald-300 hover:underline flex items-center justify-center gap-1 mt-0.5"
                    >
                      <span>{selectedGene.uniprot}</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">RCSB PDB</span>
                    <a
                      href={`https://www.rcsb.org/structure/${selectedGene.pdbId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sky-300 hover:underline flex items-center justify-center gap-1 mt-0.5"
                    >
                      <span>{selectedGene.pdbId}</span>
                      <ExternalLink size={10} />
                    </a>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">AlphaFold pLDDT</span>
                    <span className="font-bold text-amber-300 block mt-0.5">
                      {selectedGene.plddtScore}%
                    </span>
                  </div>
                </div>

                {/* Primary Sequence Box */}
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                    Amino Acid Sequence (FASTA N-terminus Fragment)
                  </span>
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-emerald-400 tracking-wider break-all select-all">
                    {selectedGene.sequenceSnippet}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Interactive 2D Molecular Topology Visualizer */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="relative w-full h-[460px] rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl bg-[#04140b] flex items-center justify-center p-4">
                {/* 2D Molecular Topology Schematic */}
                <svg viewBox="0 0 700 420" className="w-full h-full max-h-[400px]">
                  <defs>
                    <radialGradient id="proteinCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#04140b" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                  </defs>

                  <rect width="700" height="420" fill="url(#proteinCoreGlow)" rx="16" />

                  {/* Backbone Peptide Chain Path */}
                  <path
                    d="M 60 210 Q 140 100 240 220 T 420 180 T 560 240 T 640 160"
                    fill="none"
                    stroke="#064e3b"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeOpacity="0.6"
                  />

                  {/* Alpha Helices (Sinusoidal coils) */}
                  {Array.from({ length: selectedGene.helixCount }).map((_, h) => {
                    const startX = 90 + h * (480 / Math.max(1, selectedGene.helixCount));
                    const startY = 160 + Math.sin(h * 1.8) * 60;
                    const color = getResidueColor(h, true);
                    const isSelected = activeHelixIndex === h;

                    return (
                      <g 
                        key={`helix-${h}`} 
                        className="cursor-pointer transition-transform duration-200"
                        onClick={() => setActiveHelixIndex(isSelected ? null : h)}
                      >
                        {/* Coil paths */}
                        <path
                          d={`M ${startX} ${startY} 
                              C ${startX + 15} ${startY - 35}, ${startX + 30} ${startY - 35}, ${startX + 45} ${startY} 
                              C ${startX + 60} ${startY + 35}, ${startX + 75} ${startY + 35}, ${startX + 90} ${startY}`}
                          fill="none"
                          stroke={color}
                          strokeWidth={isSelected ? "7" : "5"}
                          strokeLinecap="round"
                          className="filter drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                        />
                        <circle cx={startX + 45} cy={startY} r={isSelected ? "6" : "4"} fill={color} stroke="#04140b" strokeWidth="1.5" />
                        <text
                          x={startX + 45}
                          y={startY - 20}
                          fill="#a7f3d0"
                          fontSize="10"
                          fontWeight="bold"
                          textAnchor="middle"
                        >
                          α{h + 1}
                        </text>
                      </g>
                    );
                  })}

                  {/* Beta-Sheet Arrows */}
                  {Array.from({ length: selectedGene.sheetCount }).map((_, s) => {
                    const sx = 140 + s * (400 / Math.max(1, selectedGene.sheetCount));
                    const sy = 260 + Math.cos(s * 1.5) * 45;
                    const color = getResidueColor(s, false);

                    return (
                      <g key={`sheet-${s}`} className="cursor-pointer">
                        <polygon
                          points={`${sx},${sy - 8} ${sx + 50},${sy - 8} ${sx + 65},${sy} ${sx + 50},${sy + 8} ${sx},${sy + 8}`}
                          fill={color}
                          stroke="#04140b"
                          strokeWidth="1.5"
                          opacity="0.9"
                        />
                        <text x={sx + 25} y={sy + 3} fill="#04140b" fontSize="9" fontWeight="bold" textAnchor="middle">
                          β{s + 1}
                        </text>
                      </g>
                    );
                  })}

                  {/* Catalytic Active Site Pockets */}
                  <g>
                    <circle cx="350" cy="210" r="14" fill="#ec4899" fillOpacity="0.25" stroke="#f472b6" strokeWidth="2" strokeDasharray="3 2" />
                    <circle cx="350" cy="210" r="6" fill="#f43f5e" />
                    <text x="350" y="235" fill="#f472b6" fontSize="10" fontWeight="bold" textAnchor="middle">
                      Active Pocket
                    </text>
                  </g>
                </svg>

                {/* Floating Top Left Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                  <Atom size={14} className="text-emerald-400" />
                  <span>Genomic Topology • {selectedGene.name}</span>
                </div>

                {/* Top Right Info Badge */}
                <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-xs text-slate-300">
                  <span className="font-semibold text-emerald-400">{selectedGene.helixCount} α-Helices</span> • <span className="font-semibold text-amber-400">{selectedGene.sheetCount} β-Sheets</span>
                </div>

                {/* Bottom Color Scheme Dock */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-slate-900/85 border border-slate-700/60 backdrop-blur-md flex items-center gap-3 text-xs">
                  <span className="text-[10px] text-slate-400 font-semibold uppercase">Color Mode:</span>
                  <button
                    onClick={() => setColorMode("plddt")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      colorMode === "plddt" ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    AlphaFold pLDDT
                  </button>
                  <button
                    onClick={() => setColorMode("secondary")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      colorMode === "secondary" ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Secondary Structure
                  </button>
                  <button
                    onClick={() => setColorMode("rainbow")}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                      colorMode === "rainbow" ? "bg-emerald-500 text-slate-950 font-bold" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Rainbow Chain
                  </button>
                </div>
              </div>

              {/* pLDDT Legend */}
              <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300">AlphaFold Confidence Scale:</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-900 inline-block" /> Very High (&gt;90)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" /> Confident (70-90)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" /> Low (50-70)</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-600 inline-block" /> Very Low (&lt;50)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: BIOLOGICAL PEST CONTROL MATRIX ================= */}
        {activeTab === "biocontrol" && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-2">Integrated Biological Pest Management (IPM) in Kenya</h3>
              <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
                Rather than relying exclusively on synthetic chemical pesticides that leave export residues and harm pollinators, Kenyan agro-enterprises partner with CABI, ICIPE (International Centre of Insect Physiology and Ecology), and local bio-factories to deploy living beneficial parasitoids and entomopathogens.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BIOCONTROL_AGENTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/20 backdrop-blur-sm hover:border-emerald-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Biocontrol Agent</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">Verified</span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">{item.agent}</h4>
                    <div className="text-xs font-semibold text-amber-300 mb-3">
                      Target Pest: {item.target}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {item.mechanism}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Field Efficacy: <strong className="text-emerald-300">{item.efficacy}</strong></span>
                    <span className="text-slate-400">Supplier: <strong className="text-slate-200">{item.availability}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: RHIZOSPHERE SOIL METAGENOMICS ================= */}
        {activeTab === "metagenomics" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 6 cols: Soil Metagenomic Parameter Sliders */}
            <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-5">
              <h3 className="text-lg font-bold text-white mb-1">Soil Microbiome &amp; Fertility Model</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Adjust chemical and biological soil test parameters to simulate soil microbiome health and symbiotic root colonization for Kenyan volcanic red soils and clay loams.
              </p>

              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Soil pH (Optimum: 6.0 - 6.8)</span>
                  <span className="text-emerald-400">{soilPh}</span>
                </label>
                <input
                  type="range"
                  min="4.5"
                  max="8.5"
                  step="0.1"
                  value={soilPh}
                  onChange={(e) => setSoilPh(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Soil Organic Carbon (SOC %)</span>
                  <span className="text-emerald-400">{organicCarbon}%</span>
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.1"
                  value={organicCarbon}
                  onChange={(e) => setOrganicCarbon(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Arbuscular Mycorrhizal Fungi (AMF) Colonization</span>
                  <span className="text-emerald-400">{mycorrhizalCol}%</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="95"
                  step="1"
                  value={mycorrhizalCol}
                  onChange={(e) => setMycorrhizalCol(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="pt-2 border-t border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Target Agro-Ecological Region:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Highland Volcanic", val: "volcanic" },
                    { label: "Rift Valley Loam", val: "rift" },
                    { label: "Coastal Sandy", val: "coastal" },
                  ].map((s) => (
                    <button
                      key={s.val}
                      onClick={() => setSoilType(s.val)}
                      className={`p-2 rounded-xl text-xs font-semibold transition-all border ${
                        soilType === s.val
                          ? "bg-emerald-500 text-slate-950 border-emerald-400 font-bold"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 6 cols: Calculated Soil Quality Index (SQI) */}
            <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Metagenomic Health Index</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    sqiScore > 75 ? "bg-emerald-950 text-emerald-300 border border-emerald-700" : "bg-amber-950 text-amber-300 border border-amber-700"
                  }`}>
                    {sqiScore > 75 ? "Excellent Biome" : "Microbial Depletion Detected"}
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-4">
                  <div className="text-5xl font-black text-emerald-400">{sqiScore}</div>
                  <div className="text-xs text-slate-400">/ 100 Soil Quality Index (SQI)</div>
                </div>

                <div className="space-y-3 text-xs text-slate-300 leading-relaxed mb-6">
                  <p>
                    <strong>Rhizobia Symbiosis:</strong> At pH {soilPh}, nitrogenase activity in leguminous nodules operates at approximately {Math.round(Math.max(30, 100 - Math.abs(soilPh - 6.5) * 35))}% efficiency.
                  </p>
                  <p>
                    <strong>Phosphate Solubilization:</strong> AMF root colonization of {mycorrhizalCol}% enables efficient uptake of legacy phosphorus locked in Kenyan acidic volcanic clays.
                  </p>
                  <p>
                    <strong>Organic Amendment Recommendation:</strong> Apply 3 tonnes/acre of well-cured farmyard compost enriched with *Trichoderma* inoculant to sustain microbial biodiversity.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-400 block">Recommended Soil Lab</span>
                  <span className="font-bold text-white">KALRO National Agricultural Research Labs (NARL), Kabete</span>
                </div>
                <Link
                  href="/directory"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/30 font-semibold text-xs"
                >
                  Book Soil Test
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AgriBioscienceLab;
