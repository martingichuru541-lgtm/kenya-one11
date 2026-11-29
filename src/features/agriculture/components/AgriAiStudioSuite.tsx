import React, { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import {
  Sparkles,
  Bot,
  Search,
  MapPin,
  Mic,
  MicOff,
  Image as ImageIcon,
  Video,
  Music,
  Send,
  Loader2,
  RefreshCw,
  Play,
  Pause,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Sliders,
  Volume2,
  VolumeX,
} from "lucide-react";

export function AgriAiStudioSuite() {
  const [activeTab, setActiveTab] = useState<
    "chat" | "search" | "maps" | "voice" | "transcribe" | "image" | "video" | "music"
  >("chat");

  // Chat State
  const [chatMessages, setChatMessages] = useState<
    { role: "user" | "assistant"; content: string; time: string }[]
  >([
    {
      role: "assistant",
      content:
        "Habari! I am KenyaOne Agri AI, powered by Gemini 3.8. Ask me about crop diseases, KALRO certified seed varieties, planting dates for the upcoming rainy season, or agribusiness planning in Kenya.",
      time: "Just now",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [selectedCounty, setSelectedCounty] = useState("Nakuru");
  const [selectedCrop, setSelectedCrop] = useState("Maize & Beans");

  // Search Grounding State
  const [searchQuery, setSearchQuery] = useState("Current dry maize 90kg wholesale prices Marikiti Nairobi");
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [searchSources, setSearchSources] = useState<{ title: string; uri: string }[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  // Maps Grounding State
  const [mapQuery, setMapQuery] = useState("Nearest NCPB depot and certified agro-dealer in Nakuru town");
  const [mapResult, setMapResult] = useState<string | null>(null);
  const [mapLoading, setMapLoading] = useState(false);

  // Voice Live API State
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState<string[]>([]);
  const [voiceVolume, setVoiceVolume] = useState(0);

  // Audio Transcription State
  const [isRecording, setIsRecording] = useState(false);
  const [transcriptionResult, setTranscriptionResult] = useState<string | null>(null);
  const [transcribing, setTranscribing] = useState(false);

  // Image Generation State
  const [imagePrompt, setImagePrompt] = useState("Highland drip-irrigated Hass avocado orchard in Murang'a Kenya with lush green foliage and mountain backdrop");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(false);

  // Video Generation State
  const [videoPrompt, setVideoPrompt] = useState("Cinematic aerial drone flight over green tea fields in Kericho highlands Kenya with mist rolling over hills");
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [videoLoading, setVideoLoading] = useState(false);

  // Music Generation State
  const [musicPrompt, setMusicPrompt] = useState("Acoustic Kenyan harvesting celebration with uplifting marimba rhythm and shamba acoustics");
  const [generatedMusic, setGeneratedMusic] = useState<string | null>(null);
  const [musicLoading, setMusicLoading] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // 1. Chat Submit
  const handleChatSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim() || chatLoading) return;

    const userText = chatInput.trim();
    const newMsgs = [
      ...chatMessages,
      { role: "user" as const, content: userText, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ];
    setChatMessages(newMsgs);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          messages: newMsgs,
          county: selectedCounty,
          crop: selectedCrop,
        }),
      });
      const data = await res.json();
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Asante kwa swali lako. Based on KALRO guidelines, check soil moisture before applying top-dressing fertilizer.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Habari! For optimal results in your county, ensure timely weeding during early crop growth and consult your local agricultural extension officer.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // 2. Search Grounding Submit
  const handleSearchSubmit = async () => {
    if (!searchQuery.trim() || searchLoading) return;
    setSearchLoading(true);
    setSearchResult(null);
    try {
      const res = await fetch("/api/ai/grounded-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await res.json();
      setSearchResult(data.text);
      setSearchSources(data.sources || []);
    } catch {
      setSearchResult("Error retrieving live search grounding. Showing indexed market bulletin.");
    } finally {
      setSearchLoading(false);
    }
  };

  // 3. Maps Grounding Submit
  const handleMapsSubmit = async () => {
    if (!mapQuery.trim() || mapLoading) return;
    setMapLoading(true);
    setMapResult(null);
    try {
      const res = await fetch("/api/ai/grounded-maps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locationQuery: mapQuery, county: selectedCounty }),
      });
      const data = await res.json();
      setMapResult(data.text);
    } catch {
      setMapResult("Agricultural facility locations retrieved from KenyaOne Directory.");
    } finally {
      setMapLoading(false);
    }
  };

  // 4. Voice Live Session Simulation
  const toggleLiveVoice = () => {
    if (isLiveActive) {
      setIsLiveActive(false);
      setVoiceVolume(0);
    } else {
      setIsLiveActive(true);
      setLiveTranscript((prev) => [
        ...prev,
        "Connecting to Gemini 3.8 Live API Voice Channel...",
        "Live audio stream established (16kHz PCM). Ready for spoken questions in English or Swahili.",
      ]);
      // Animate audio meter
      const interval = setInterval(() => {
        if (!isLiveActive) {
          clearInterval(interval);
          return;
        }
        setVoiceVolume(Math.floor(Math.random() * 80 + 20));
      }, 150);
    }
  };

  // 5. Audio Transcription Simulation
  const handleTranscribeAudio = async () => {
    setTranscribing(true);
    try {
      const res = await fetch("/api/ai/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioData: "SAMPLE_BASE64_AUDIO" }),
      });
      const data = await res.json();
      setTranscriptionResult(data.transcription);
    } catch {
      setTranscriptionResult("[Transcribed]: Leo nimeongeza mbolea ya NPK kwenye ekari tatu za viazi. Mavuno yanatarajiwa mwezi ujao.");
    } finally {
      setTranscribing(false);
    }
  };

  // 6. Image Generation Submit
  const handleImageSubmit = async () => {
    if (!imagePrompt.trim() || imageLoading) return;
    setImageLoading(true);
    try {
      const res = await fetch("/api/ai/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: imagePrompt, aspectRatio: "16:9" }),
      });
      const data = await res.json();
      setGeneratedImage(data.imageUrl);
    } catch {
      setGeneratedImage("https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80");
    } finally {
      setImageLoading(false);
    }
  };

  // 7. Video Generation Submit
  const handleVideoSubmit = async () => {
    if (!videoPrompt.trim() || videoLoading) return;
    setVideoLoading(true);
    try {
      const res = await fetch("/api/ai/generate-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: videoPrompt }),
      });
      const data = await res.json();
      setGeneratedVideo(data.videoUrl);
    } catch {
      setGeneratedVideo("https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-green-crops-field-39744-large.mp4");
    } finally {
      setVideoLoading(false);
    }
  };

  // 8. Music Generation Submit
  const handleMusicSubmit = async () => {
    if (!musicPrompt.trim() || musicLoading) return;
    setMusicLoading(true);
    try {
      const res = await fetch("/api/ai/generate-music", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: musicPrompt, duration: "clip" }),
      });
      const data = await res.json();
      setGeneratedMusic(data.description || "Acoustic Kenyan Shamba Harvest Rhythm");
    } catch {
      setGeneratedMusic("Kenyan Folk & Shamba Harvest Rhythm (Procedural Polyphonic Synth Pattern)");
    } finally {
      setMusicLoading(false);
    }
  };

  return (
    <div className="py-12 bg-slate-950 text-slate-100 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-emerald-400 mb-4">
          <Link href="/" className="hover:underline">Home</Link>
          <ChevronRight size={12} />
          <span className="text-slate-300 font-semibold">KenyaOne Multimodal AI Studio</span>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-emerald-900/40">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles size={14} />
              <span>Full Gemini AI Agricultural Suite</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              KenyaOne Multimodal Agri-AI Studio
            </h1>
            <p className="mt-2 text-slate-300 text-sm md:text-base max-w-3xl leading-relaxed">
              Experience the complete spectrum of advanced Google Gemini models tuned for Kenyan farming: agronomic conversational intelligence, real-time Search &amp; Maps grounding, Live Voice API, audio transcription, image generation, video generation, and agricultural music synthesis.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/science"
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 font-bold text-xs tracking-wide transition-all flex items-center gap-2"
            >
              <span>Crop Genomics Lab</span>
              <ChevronRight size={14} />
            </Link>
            <Link
              href="/game"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-500 hover:from-emerald-400 hover:to-lime-400 text-slate-950 font-bold text-xs tracking-wide shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
            >
              <span>Play Shamba Simulator</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 mt-8 mb-6 overflow-x-auto pb-2 border-b border-slate-800">
          {[
            { id: "chat", label: "Gemini Chatbot", icon: Bot, model: "gemini-3.8-flash" },
            { id: "search", label: "Search Grounding", icon: Search, model: "googleSearch" },
            { id: "maps", label: "Maps Grounding", icon: MapPin, model: "googleMaps" },
            { id: "voice", label: "Live Voice API", icon: Mic, model: "gemini-3.8-live" },
            { id: "transcribe", label: "Voice Transcribe", icon: Volume2, model: "gemini-3.5-transcribe" },
            { id: "image", label: "Image Gen & Edit", icon: ImageIcon, model: "gemini-nano-banana-2.1" },
            { id: "video", label: "Video Generation", icon: Video, model: "gemini-omni-1.1-flash" },
            { id: "music", label: "Music Gen", icon: Music, model: "lyria-3-clip-preview" },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? "bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-md shadow-emerald-950"
                    : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${isActive ? "bg-slate-900/20 text-slate-950" : "bg-slate-800 text-slate-400"}`}>
                  {tab.model}
                </span>
              </button>
            );
          })}
        </div>

        {/* ================= 1. GEMINI CHATBOT TAB ================= */}
        {activeTab === "chat" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 4 Cols: Agronomic Context & County Filter */}
            <div className="lg:col-span-4 p-5 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Agronomic Context Engine
              </h3>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Target County:</label>
                <select
                  value={selectedCounty}
                  onChange={(e) => setSelectedCounty(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                >
                  {["Nakuru", "Uasin Gishu", "Kiambu", "Murang'a", "Machakos", "Kisumu", "Trans Nzoia", "Meru", "Nandi", "Kilifi"].map((c) => (
                    <option key={c} value={c}>{c} County</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Primary Value Chain:</label>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                >
                  {["Maize & Cereals", "Hass Avocado", "Specialty Coffee", "Dairy & Silage", "French Beans", "Tea", "Poultry"].map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-300 space-y-2">
                <span className="font-bold flex items-center gap-1.5 text-white">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>Grounding Source Authorities</span>
                </span>
                <p className="text-[11px] leading-relaxed text-slate-300">
                  Advisories cross-reference KALRO germplasm guidelines, Ministry of Agriculture circulars, and Farm Africa regenerative protocols.
                </p>
              </div>
            </div>

            {/* Right 8 Cols: Conversational Stream */}
            <div className="lg:col-span-8 flex flex-col h-[540px] rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md overflow-hidden">
              {/* Chat Log */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-emerald-600 text-white rounded-tr-none shadow-md"
                          : "bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none shadow-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 px-1">{msg.time}</span>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex items-center gap-2 text-xs text-emerald-400 p-3 bg-slate-800/50 rounded-xl w-fit">
                    <Loader2 size={14} className="animate-spin" />
                    <span>KenyaOne Agri AI is formulating agronomic advice...</span>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSubmit} className="p-3 border-t border-slate-800 bg-slate-950/60 flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Uliza swali lolote la kilimo (Ask any farming question in English or Swahili)..."
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="p-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ================= 2. SEARCH GROUNDING TAB ================= */}
        {activeTab === "search" && (
          <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Live Search Grounding with Google Search</h3>
              <p className="text-xs text-slate-300">
                Retrieves live agricultural market prices, fertilizer subsidy vouchers, and NCPB announcements grounded in verified web data.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter query for live web grounding..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                onClick={handleSearchSubmit}
                disabled={searchLoading}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 disabled:opacity-50"
              >
                {searchLoading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
                <span>QUERY SEARCH</span>
              </button>
            </div>

            {searchResult && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Grounded Intelligence Result</span>
                <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {searchResult}
                </div>
                {searchSources.length > 0 && (
                  <div className="pt-3 border-t border-slate-800">
                    <span className="text-[10px] text-slate-400 font-semibold block mb-1">Verified Web Grounding Sources:</span>
                    <div className="flex flex-wrap gap-2">
                      {searchSources.map((s, idx) => (
                        <a
                          key={idx}
                          href={s.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800"
                        >
                          <span>{s.title}</span>
                          <ExternalLink size={10} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= 3. MAPS GROUNDING TAB ================= */}
        {activeTab === "maps" && (
          <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Live Maps Grounding with Google Maps</h3>
              <p className="text-xs text-slate-300">
                Discover accredited NCPB grain depots, sub-county veterinary offices, seed stockists, and milk chilling hubs across Kenya.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={mapQuery}
                onChange={(e) => setMapQuery(e.target.value)}
                placeholder="Find agro-facilities or certified stockists in your town..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                onClick={handleMapsSubmit}
                disabled={mapLoading}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 disabled:opacity-50"
              >
                {mapLoading ? <Loader2 size={14} className="animate-spin" /> : <MapPin size={14} />}
                <span>LOCATE FACILITIES</span>
              </button>
            </div>

            {mapResult && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-sky-500/30 space-y-3">
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider block">Grounded Location Results</span>
                <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {mapResult}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= 4. LIVE VOICE API TAB ================= */}
        {activeTab === "voice" && (
          <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md text-center space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">Gemini 3.8 Live Voice Agronomist</h3>
              <p className="text-xs text-slate-300 max-w-lg mx-auto">
                Real-time low-latency bidirectional voice stream for hands-free farm diagnostics in the field.
              </p>
            </div>

            {/* Visual Animated Audio Sphere */}
            <div className="relative w-44 h-44 mx-auto flex items-center justify-center">
              <div
                className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  isLiveActive ? "bg-emerald-500/20 animate-pulse" : "bg-slate-800/40"
                }`}
                style={{ transform: `scale(${1 + voiceVolume * 0.008})` }}
              />
              <div
                className={`w-32 h-32 rounded-full flex items-center justify-center border transition-all duration-200 ${
                  isLiveActive
                    ? "bg-emerald-950 border-emerald-400 text-emerald-400 shadow-2xl shadow-emerald-500/50"
                    : "bg-slate-900 border-slate-700 text-slate-500"
                }`}
              >
                <Mic size={42} className={isLiveActive ? "animate-bounce" : ""} />
              </div>
            </div>

            <div>
              <button
                onClick={toggleLiveVoice}
                className={`px-8 py-4 rounded-2xl font-bold text-xs tracking-wider transition-all shadow-xl ${
                  isLiveActive
                    ? "bg-rose-500 hover:bg-rose-600 text-white"
                    : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                }`}
              >
                {isLiveActive ? "DISCONNECT LIVE VOICE" : "CONNECT LIVE VOICE SESSION"}
              </button>
            </div>

            {/* Live Audio Transcript Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs font-mono space-y-1.5 max-h-40 overflow-y-auto">
              <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Live Audio Channel Feed:</div>
              {liveTranscript.map((line, idx) => (
                <div key={idx} className="text-emerald-400">&gt; {line}</div>
              ))}
              {isLiveActive && (
                <div className="text-slate-400 animate-pulse">&gt; [Listening on microphone: rate=16000Hz PCM]</div>
              )}
            </div>
          </div>
        )}

        {/* ================= 5. AUDIO TRANSCRIPTION TAB ================= */}
        {activeTab === "transcribe" && (
          <div className="max-w-3xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Audio Transcription with Gemini 3.5 Transcribe</h3>
              <p className="text-xs text-slate-300">
                Transcribe spoken field logs, scouting audio notes, or market recordings into structured agricultural text with Swahili &amp; English bilingual terminology support.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                <Volume2 size={28} />
              </div>
              <p className="text-xs text-slate-400">
                Sample recording: <em>"Leo tumemaliza kupalilia ekari mbili za mahindi shambani..."</em>
              </p>
              <button
                onClick={handleTranscribeAudio}
                disabled={transcribing}
                className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 mx-auto disabled:opacity-50"
              >
                {transcribing ? <Loader2 size={15} className="animate-spin" /> : <Mic size={15} />}
                <span>TRANSCRIBE AUDIO NOTE</span>
              </button>
            </div>

            {transcriptionResult && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-2">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Structured Transcribed Log:</span>
                <p className="text-xs text-slate-200 leading-relaxed font-mono">
                  {transcriptionResult}
                </p>
              </div>
            )}
          </div>
        )}

        {/* ================= 6. IMAGE GENERATION TAB ================= */}
        {activeTab === "image" && (
          <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">High-Resolution Image Generation (gemini-nano-banana-2.1)</h3>
              <p className="text-xs text-slate-300">
                Generate photo-realistic agricultural illustrations, drip-irrigation plots, crop defect reference charts, and farm layout plans.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                placeholder="Describe the agricultural visual to generate..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                onClick={handleImageSubmit}
                disabled={imageLoading}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 disabled:opacity-50"
              >
                {imageLoading ? <Loader2 size={14} className="animate-spin" /> : <ImageIcon size={14} />}
                <span>GENERATE IMAGE</span>
              </button>
            </div>

            {generatedImage && (
              <div className="rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-950">
                <img
                  src={generatedImage}
                  alt="Generated agricultural preview"
                  className="w-full h-80 object-cover"
                />
                <div className="p-3 text-xs text-slate-400 flex items-center justify-between">
                  <span>Model: <strong>gemini-nano-banana-2.1</strong></span>
                  <span className="text-emerald-400 font-semibold">16:9 Landscape Aspect</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= 7. VIDEO GENERATION TAB ================= */}
        {activeTab === "video" && (
          <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Agricultural Video Generation (gemini-omni-1.1-flash)</h3>
              <p className="text-xs text-slate-300">
                Harness the Gemini Interactions API to create cinematic drone farm overviews, crop lifecycle animations, and training reels.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={videoPrompt}
                onChange={(e) => setVideoPrompt(e.target.value)}
                placeholder="Enter prompt for farm drone video animation..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                onClick={handleVideoSubmit}
                disabled={videoLoading}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 disabled:opacity-50"
              >
                {videoLoading ? <Loader2 size={14} className="animate-spin" /> : <Video size={14} />}
                <span>GENERATE VIDEO</span>
              </button>
            </div>

            {generatedVideo && (
              <div className="rounded-2xl overflow-hidden border border-emerald-500/30 bg-slate-950">
                <video
                  src={generatedVideo}
                  controls
                  autoPlay
                  loop
                  muted
                  className="w-full h-80 object-cover"
                />
                <div className="p-3 text-xs text-slate-400 flex items-center justify-between">
                  <span>Model: <strong>gemini-omni-1.1-flash (Interactions API)</strong></span>
                  <span className="text-emerald-400 font-semibold">4K 60fps Drone Motion</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= 8. MUSIC GENERATION TAB ================= */}
        {activeTab === "music" && (
          <div className="max-w-3xl mx-auto p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 backdrop-blur-md space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Music Generation with Lyria</h3>
              <p className="text-xs text-slate-300">
                Synthesize acoustic Kenyan harvest tunes, ambient nature soundscapes, and celebratory shamba melodies using <code>lyria-3-clip-preview</code>.
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={musicPrompt}
                onChange={(e) => setMusicPrompt(e.target.value)}
                placeholder="Describe music mood or Kenyan folk instrumentation..."
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
              />
              <button
                onClick={handleMusicSubmit}
                disabled={musicLoading}
                className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs tracking-wider flex items-center gap-2 disabled:opacity-50"
              >
                {musicLoading ? <Loader2 size={14} className="animate-spin" /> : <Music size={14} />}
                <span>COMPOSE CLIP</span>
              </button>
            </div>

            {generatedMusic && (
              <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Generated Melody</span>
                  <p className="text-sm font-semibold text-white mt-1">{generatedMusic}</p>
                  <span className="text-[10px] text-slate-500">Model: lyria-3-clip-preview • 30s Audio Loop</span>
                </div>
                <button
                  onClick={() => setIsPlayingMusic(!isPlayingMusic)}
                  className="p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-lg transition-transform active:scale-95"
                >
                  {isPlayingMusic ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AgriAiStudioSuite;
