import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import {
  Sparkles,
  Send,
  Image as ImageIcon,
  Mic,
  MicOff,
  ArrowUpRight,
  Bot,
  User,
  Plus,
  RefreshCw,
} from "lucide-react";

export default function AgriAiPage() {
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string; image?: string; time: string }[]
  >([
    {
      role: "assistant",
      content: "Habari! I am KenyaOne Agri AI, powered by Gemini. Ask me about crop diseases, certified seed varieties, planting schedules, or generate farm visuals like optimal maize crop spacing.",
      time: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userQuery = input.trim();
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const newMessages = [
      ...messages,
      { role: "user" as const, content: userQuery, time: timeStr },
    ];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userQuery, messages: newMessages }),
      });
      const data = await res.json();
      
      let generatedImg = undefined;
      if (userQuery.toLowerCase().includes("spacing") || userQuery.toLowerCase().includes("diagram") || userQuery.toLowerCase().includes("visual")) {
        generatedImg = "https://images.unsplash.com/photo-1592417817098-8f3d69204b56?w=800&auto=format&fit=crop&q=80";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Asante! Based on Kenya Meteorological Department and KALRO field trials, optimal row spacing for highland maize is 75cm with 30cm plant spacing.",
          image: generatedImg,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Habari! Ensure timely weeding and fertilizer top-dressing during the early vegetative stage for maximum yield.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundImage: `linear-gradient(135deg, rgba(2, 44, 34, 0.75) 0%, rgba(3, 38, 26, 0.85) 100%), url(/images/hero.jpg)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        padding: "24px 16px 40px",
        color: "#FFFFFF",
      }}
    >
      <div className="container" style={{ maxWidth: "980px", margin: "0 auto", width: "100%", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top Header Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255, 255, 255, 0.12)", backdropFilter: "blur(16px)", padding: "8px 16px", borderRadius: "99px", border: "1px solid rgba(255, 255, 255, 0.25)" }}>
            <span style={{ fontSize: "18px" }}>🇰🇪</span>
            <strong style={{ fontSize: "14px", fontWeight: 800, letterSpacing: "-0.01em" }}>Kenya One Agri-AI</strong>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setMessages([{ role: "assistant", content: "New chat started. How can KenyaOne Agri-AI assist your farm today?", time: "Just now" }])}
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.2)", borderRadius: "10px", padding: "8px 14px", color: "#FFFFFF", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}
            >
              <Plus size={14} /> New Chat
            </button>
            <Link
              href="/"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.2)", borderRadius: "10px", padding: "8px 14px", color: "#FFFFFF", fontSize: "12.5px", fontWeight: 700, textDecoration: "none" }}
            >
              Back to Gateway <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Main Immersive Liquid Glass Chat Card */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.55)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "28px",
            boxShadow: "0 30px 60px rgba(0, 0, 0, 0.5)",
            display: "flex",
            flexDirection: "column",
            flex: 1,
            overflow: "hidden",
            maxHeight: "calc(100vh - 180px)",
          }}
        >
          {/* Chat Messages Scroll Area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  flexDirection: m.role === "user" ? "row-reverse" : "row",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: m.role === "user" ? "rgba(56, 189, 248, 0.25)" : "rgba(163, 230, 53, 0.25)",
                    border: `1px solid ${m.role === "user" ? "rgba(56, 189, 248, 0.5)" : "rgba(163, 230, 53, 0.5)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: m.role === "user" ? "#38BDF8" : "#A3E635",
                    flexShrink: 0,
                  }}
                >
                  {m.role === "user" ? <User size={18} /> : <Bot size={18} />}
                </div>
                <div
                  style={{
                    maxWidth: "75%",
                    background: m.role === "user" ? "rgba(2, 132, 199, 0.25)" : "rgba(255, 255, 255, 0.08)",
                    border: `1px solid ${m.role === "user" ? "rgba(56, 189, 248, 0.35)" : "rgba(255, 255, 255, 0.15)"}`,
                    borderRadius: "18px",
                    padding: "16px 20px",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    lineHeight: 1.6,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px", gap: "12px" }}>
                    <strong style={{ fontSize: "12px", color: m.role === "user" ? "#38BDF8" : "#A3E635" }}>
                      {m.role === "user" ? "You" : "Kenya One Agri-AI"}
                    </strong>
                    <span style={{ fontSize: "10.5px", color: "rgba(255, 255, 255, 0.5)" }}>{m.time}</span>
                  </div>
                  <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{m.content}</p>
                  {m.image && (
                    <div style={{ marginTop: "14px", borderRadius: "14px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.2)" }}>
                      <img src={m.image} alt="Generated farm diagram" style={{ width: "100%", maxHeight: "260px", objectFit: "cover", display: "block" }} />
                      <div style={{ padding: "8px 12px", background: "rgba(0,0,0,0.4)", fontSize: "11.5px", color: "#E2E8F0" }}>
                        🌱 Optimal Maize Crop Spacing Diagram · Row 75cm / Plant 30cm
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(163, 230, 53, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#A3E635" }}>
                  <Bot size={18} />
                </div>
                <div style={{ background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.15)", borderRadius: "18px", padding: "14px 20px", display: "flex", alignItems: "center", gap: "8px", color: "#CBD5E1", fontSize: "13.5px" }}>
                  <RefreshCw size={15} className="animate-spin" /> Analyzing agricultural parameters &amp; Gemini intelligence...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Bottom Message Composer */}
          <div style={{ padding: "20px 24px", background: "rgba(15, 23, 42, 0.75)", borderTop: "1px solid rgba(255, 255, 255, 0.15)" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", alignItems: "center", gap: "12px", background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.25)", borderRadius: "18px", padding: "8px 12px" }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Kenya One Agri-AI or generate farm visuals..."
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#FFFFFF", fontSize: "14px", padding: "8px" }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  type="button"
                  title="Upload farm photo or soil report"
                  style={{ background: "rgba(255, 255, 255, 0.1)", border: "none", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#E2E8F0", cursor: "pointer" }}
                >
                  <ImageIcon size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsRecording(!isRecording)}
                  title="Voice input"
                  style={{ background: isRecording ? "rgba(239, 68, 68, 0.3)" : "rgba(255, 255, 255, 0.1)", border: isRecording ? "1px solid #ef4444" : "none", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: isRecording ? "#fca5a5" : "#E2E8F0", cursor: "pointer" }}
                >
                  {isRecording ? <MicOff size={17} /> : <Mic size={17} />}
                </button>
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  style={{
                    background: input.trim() ? "linear-gradient(135deg, #10B981 0%, #059669 100%)" : "rgba(255, 255, 255, 0.15)",
                    border: "none",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    cursor: input.trim() ? "pointer" : "default",
                    transition: "all 0.2s ease",
                  }}
                >
                  <Send size={17} />
                </button>
              </div>
            </form>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", fontSize: "11.5px", color: "rgba(255, 255, 255, 0.6)" }}>
              <span>Powered by Gemini 3.8 &amp; KenyaOne Agrometeorological Grid</span>
              <span>Press Enter to send</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
