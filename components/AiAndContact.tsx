"use client";

import React, { useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";
import {
  ArrowUpRight,
  HeartHandshake,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

interface AiAndContactProps {
  lang: "en" | "bn";
}

interface ChatMessage {
  role: "ai" | "user";
  text: string;
  actionLabel?: string;
  actionHref?: string;
}

const QUICK_PROMPTS = [
  {
    id: "rooftop",
    labelEn: "🏢 Rooftop CAD Studio",
    labelBn: "🏢 রুফটপ CAD স্টুডিও",
    queryEn: "Tell me about the 3D Building Rooftop & CAD Decoration Studio",
    queryBn: "৩ডি বিল্ডিং রুফটপ ও CAD ডেকোরেশন স্টুডিও সম্পর্কে বলুন",
  },
  {
    id: "tea",
    labelEn: "☕ 3D Tea Lounge",
    labelBn: "☕ ৩ডি টি লাউঞ্জ",
    queryEn: "Show me the Cozy 3D Tea Lounge & Rooftop Guitar Jam",
    queryBn: "কোজি ৩ডি টি লাউঞ্জ ও রুফটপ গিটার জ্যাম সম্পর্কে বলুন",
  },
  {
    id: "mood",
    labelEn: "💙 Feeling Low / Chat",
    labelBn: "💙 মন খারাপ / গল্প করি",
    queryEn: "Today I'm feeling a bit overwhelmed and just wanted someone to talk to.",
    queryBn: "আজ মনটা একটু খারাপ লাগছে, তোমার সাথে একটু কথা বলতে চাই।",
  },
  {
    id: "happy",
    labelEn: "✨ Share Good News",
    labelBn: "✨ খুশির খবর শেয়ার করি",
    queryEn: "I'm feeling really happy and inspired today!",
    queryBn: "আজ আমার মনটা অনেক ভালো লাগছে!",
  },
  {
    id: "shader",
    labelEn: "🌊 GLSL Shaders",
    labelBn: "🌊 GLSL শেডার",
    queryEn: "How does the GLSL Shader Lab work?",
    queryBn: "GLSL শেডার ল্যাব কীভাবে কাজ করে?",
  },
  {
    id: "studio",
    labelEn: "🎧 3D Studio",
    labelBn: "🎧 ৩ডি স্টুডিও",
    queryEn: "Tell me about the 3D Audio Configurator",
    queryBn: "৩ডি অডিও কনফিগারেটর সম্পর্কে বলুন",
  },
  {
    id: "tour",
    labelEn: "🌐 360° Tour",
    labelBn: "🌐 ৩৬০° ট্যুর",
    queryEn: "Explore the 360° Spatial Rooms",
    queryBn: "৩৬০° ভার্চুয়াল রুম সম্পর্কে জানতে চাই",
  },
];

// Reusable Executive Suit & Tie Avatar SVG
function ExecutiveAvatar({ size = "sm" }: { size?: "sm" | "md" }) {
  const dimensions = size === "md" ? "w-9 h-9" : "w-8 h-8";
  const iconDimensions = size === "md" ? "w-7 h-7" : "w-6 h-6";

  return (
    <span
      className={`relative ${dimensions} rounded-full bg-gradient-to-br from-cyan-400 via-sky-400 to-purple-500 p-[1.5px] shadow-[0_0_15px_rgba(0,243,255,0.35)] shrink-0`}
    >
      <span className="w-full h-full rounded-full bg-[#080e24] flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 64 64"
          className={`${iconDimensions} text-cyan-300`}
          fill="currentColor"
        >
          {/* Head & Styled Hair */}
          <path d="M32 10c-7.5 0-13 5.2-13 13 0 6.8 5.2 13 13 13s13-6.2 13-13c0-7.8-5.5-13-13-13zm0 23.2c-5.6 0-9.8-4.6-9.8-10.2 0-1 .1-1.9.4-2.8 2.4.7 5.7.5 8.8-1.2 2.4-1.3 4.4-1.4 6.6-.4 1.6.7 2.8 1.8 3.6 3.1.1.4.2.9.2 1.3 0 5.6-4.2 10.2-9.8 10.2z" />
          {/* Suit Shoulders & Tie */}
          <path d="M12 54c1.5-8.5 7.2-13.2 14.5-14.5l3.5 9.5 2-6-2-3.5h4l-2 3.5 2 6 3.5-9.5C44.8 40.8 50.5 45.5 52 54H12z" />
        </svg>
      </span>
      {/* Live Online Indicator */}
      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#070c1f]" />
    </span>
  );
}

export default function AiAndContact({ lang }: AiAndContactProps) {
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const getInitialMessage = (currentLang: "en" | "bn"): ChatMessage => ({
    role: "ai",
    text:
      currentLang === "en"
        ? "Hi there! I'm XUBO AI. Explore our new 3D Building Rooftop & CAD Studio (Infinity Pool, Timber Pergola, Firepit & Blueprint Garden), Cozy Tea Lounge, Rooftop Guitar Jam, GLSL Shaders & 360° Rooms—or simply share how your day is going!"
        : "হ্যালো! আমি XUBO AI। আমাদের নতুন ৩ডি বিল্ডিং রুফটপ ও CAD স্টুডিও (ইনফিনিটি পুল, পারগোলা, ফায়ারপিট ও ব্লুপ্রিন্ট গার্ডেন), কোজি টি লাউঞ্জ, রুফটপ গিটার জ্যাম ও ৩৬০° রুম ঘুরে দেখুন—অথবা বন্ধুর মতো আপনার মনের যেকোনো কথা শেয়ার করুন!",
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    getInitialMessage(lang),
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isTyping, aiOpen]);

  // Detect if the user's message relates to a 3D module so we can attach a quick-jump button
  const detectSectionAction = (
    text: string
  ): { actionLabel?: string; actionHref?: string } => {
    const q = text.toLowerCase();
    if (
      q.includes("rooftop") ||
      q.includes("cad") ||
      q.includes("pool") ||
      q.includes("pergola") ||
      q.includes("firepit") ||
      q.includes("decoration") ||
      q.includes("রুফটপ") ||
      q.includes("ছাদ") ||
      q.includes("ডেকোরেশন") ||
      q.includes("পুল")
    ) {
      return {
        actionLabel: lang === "en" ? "Open Rooftop CAD" : "রুফটপ CAD দেখুন",
        actionHref: "#rooftop-cad",
      };
    }
    if (
      q.includes("tea") ||
      q.includes("lounge") ||
      q.includes("sofa") ||
      q.includes("চা") ||
      q.includes("টি লাউঞ্জ")
    ) {
      return {
        actionLabel: lang === "en" ? "Visit Tea Lounge" : "টি লাউঞ্জে যান",
        actionHref: "#tea-lounge",
      };
    }
    if (q.includes("shader") || q.includes("glsl") || q.includes("শেডার")) {
      return {
        actionLabel: lang === "en" ? "Open Shader Lab" : "শেডার ল্যাবে যান",
        actionHref: "#shader-lab",
      };
    }
    if (
      q.includes("headphone") ||
      q.includes("audio") ||
      q.includes("configurator") ||
      q.includes("studio") ||
      q.includes("স্টুডিও") ||
      q.includes("হেডফোন")
    ) {
      return {
        actionLabel: lang === "en" ? "Launch 3D Studio" : "৩ডি স্টুডিও চালু করুন",
        actionHref: "#configurator",
      };
    }
    if (
      q.includes("360") ||
      q.includes("tour") ||
      q.includes("room") ||
      q.includes("ট্যুর") ||
      q.includes("রুম")
    ) {
      return {
        actionLabel: lang === "en" ? "Enter 360° Tour" : "৩৬০° ট্যুরে যান",
        actionHref: "#virtual-tour",
      };
    }
    return {};
  };

  // Fallback empathetic & smart local response if offline or API limit reached
  const getFallbackResponse = (rawQuery: string): ChatMessage => {
    const q = rawQuery.toLowerCase();
    const action = detectSectionAction(q);

    if (
      q.includes("sad") ||
      q.includes("low") ||
      q.includes("stress") ||
      q.includes("lonely") ||
      q.includes("hurt") ||
      q.includes("মন খারাপ") ||
      q.includes("কষ্ট") ||
      q.includes("দুঃখ") ||
      q.includes("ভালো লাগছে না")
    ) {
      return {
        role: "ai",
        text:
          lang === "en"
            ? "I'm really glad you shared that with me. Heavy days happen to all of us—take a slow deep breath, be gentle with yourself, and tell me what's on your mind if you'd like to talk it through."
            : "মনের কথাটা শেয়ার করার জন্য ধন্যবাদ। জীবনের কিছু দিন একটু ভারী মনে হতেই পারে—একটু গভীর শ্বাস নিন, নিজেকে সময় দিন। মন হালকা করতে চাইলে খুলে বলতে পারেন, আমি আপনার পাশে আছি।",
      };
    }

    if (
      q.includes("happy") ||
      q.includes("good") ||
      q.includes("excited") ||
      q.includes("খুশি") ||
      q.includes("ভালো") ||
      q.includes("আনন্দ")
    ) {
      return {
        role: "ai",
        text:
          lang === "en"
            ? "That's wonderful to hear! Positive energy makes everything brighter—what made today special for you?"
            : "শুনে মনটা ভরে গেল! আপনার এই আনন্দের মুহূর্তটাই সবচেয়ে সুন্দর—আজ বিশেষ কী ঘটেছে বলুন তো?",
      };
    }

    if (action.actionHref === "#rooftop-cad") {
      return {
        role: "ai",
        text:
          lang === "en"
            ? "Our new High-Rise Rooftop & CAD Studio features 4 interactive architectural themes: Infinity Pool & Sun Deck, Timber Pergola & Sofa Suite, Sky Bar & Firepit, and Biophilic CAD Garden—with live camera switches, lighting toggle, and one-click CSS/design token copying!"
            : "আমাদের নতুন হাই-রাইজ রুফটপ ও CAD স্টুডিওতে ৪টি ইন্টারঅ্যাক্টিভ থিম আছে: Infinity Pool & Sun Deck, Timber Pergola & Sofa Suite, Sky Bar & Firepit, এবং Biophilic CAD Garden। আপনি সরাসরি ক্যামেরা ভিউ ও লাইটিং পরিবর্তন করতে এবং ডিজাইন টোকেন কপি করতে পারবেন!",
        ...action,
      };
    }

    if (action.actionHref === "#tea-lounge") {
      return {
        role: "ai",
        text:
          lang === "en"
            ? "In the Cozy 3D Tea Lounge, two friends relax on the sofa sipping hot steaming tea with customizable mood lighting—and right below the Rooftop CAD Studio, you can enjoy our 3:00 AM Rooftop Guitar Jam!"
            : "কোজি ৩ডি টি লাউঞ্জে দুই বন্ধু সোফায় বসে গরম চা উপভোগ করছে, সাথে রয়েছে রিয়েল-টাইম মুড লাইটিং—আর রুফটপ CAD স্টুডিওর ঠিক নিচেই আছে রাত ৩টার রুফটপ গিটার জ্যাম!",
        ...action,
      };
    }

    if (action.actionHref) {
      return {
        role: "ai",
        text:
          lang === "en"
            ? "You can interact directly with that 3D module right on this page—tap the button below to jump straight to it!"
            : "আপনি সরাসরি নিচের বাটনে ক্লিক করে সেই ৩ডি মডিউলটি ব্যবহার করে দেখতে পারেন!",
        ...action,
      };
    }

    return {
      role: "ai",
      text:
        lang === "en"
          ? "I'm always here—whether you want to talk about life, explore our new 3D Rooftop CAD Studio, Cozy Tea Lounge, GLSL Shaders, or 360° virtual rooms."
          : "আমি সবসময় আছি—আপনি জীবনের যেকোনো সুখ-দুঃখের গল্প করতে পারেন অথবা আমাদের নতুন ৩ডি রুফটপ CAD স্টুডিও, টি লাউঞ্জ, GLSL শেডার ও ৩৬০° ভার্চুয়াল রুম ঘুরে দেখতে পারেন।",
    };
  };

  const triggerPrompt = async (promptText: string) => {
    if (!promptText.trim() || isTyping) return;

    const updatedHistory: ChatMessage[] = [
      ...chatHistory,
      { role: "user", text: promptText },
    ];
    setChatHistory(updatedHistory);
    setAiInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: promptText,
          history: updatedHistory,
          lang,
        }),
      });

      if (!res.ok) throw new Error("API fallback");

      const data = await res.json();
      const action = detectSectionAction(promptText);

      setChatHistory((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.reply,
          ...action,
        },
      ]);
    } catch {
      const fallback = getFallbackResponse(promptText);
      setChatHistory((prev) => [...prev, fallback]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    triggerPrompt(aiInput.trim());
  };

  const handleResetChat = () => {
    setChatHistory([getInitialMessage(lang)]);
  };

  const handleActionNavigate = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    if (window.innerWidth < 640) {
      setAiOpen(false);
    }
  };

  return (
    <>
      {/* CLEAN ARCHITECTURAL FOOTER */}
      <footer
        id="contact"
        className="border-t border-white/10 py-10 sm:py-12 px-4 sm:px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 text-center md:text-left"
      >
        <BrandLogo />

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 font-mono text-[11px] text-slate-300">
          <a href="#rooftop-cad" className="hover:text-cyan-400 transition">
            ROOFTOP CAD
          </a>
          <span className="text-white/20">•</span>
          <a href="#shader-lab" className="hover:text-cyan-400 transition">
            SHADER LAB
          </a>
          <span className="text-white/20">•</span>
          <a href="#configurator" className="hover:text-purple-400 transition">
            3D STUDIO
          </a>
          <span className="text-white/20">•</span>
          <a href="#virtual-tour" className="hover:text-emerald-400 transition">
            360° TOUR
          </a>
        </div>

        <p className="font-mono text-[11px] text-slate-400">
          © 2026 JUBAYER XUBO • SPATIAL 3D ENGINE
        </p>
      </footer>

      {/* FLOATING EMPATHETIC SPATIAL AI CONCIERGE */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        {aiOpen ? (
          <div className="w-[calc(100vw-2rem)] max-w-[410px] rounded-3xl bg-[#060a1b]/95 backdrop-blur-2xl border border-cyan-400/35 shadow-[0_25px_75px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col">
            {/* AI Header */}
            <div className="bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-purple-500/15 px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <ExecutiveAvatar size="sm" />
                <div>
                  <p className="font-display font-bold text-xs text-white tracking-wide flex items-center gap-1.5">
                    <span>XUBO AI</span>
                    <HeartHandshake className="w-3.5 h-3.5 text-purple-400" />
                  </p>
                  <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>GEMINI NEURAL • EMPATHY MODE</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleResetChat}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
                  title="Reset Conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setAiOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                  title="Close Assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Conversation Feed */}
            <div className="h-64 sm:h-72 overflow-y-auto p-4 space-y-3 text-xs">
              {chatHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                      msg.role === "ai"
                        ? "bg-white/[0.05] text-slate-200 border border-white/10 rounded-tl-sm"
                        : "bg-gradient-to-r from-cyan-400/25 to-purple-500/25 text-white border border-cyan-400/35 rounded-tr-sm"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.actionHref && msg.actionLabel && (
                      <button
                        onClick={() => handleActionNavigate(msg.actionHref!)}
                        className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-400 text-slate-950 font-bold text-[11px] hover:brightness-110 transition cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                      >
                        <span>{msg.actionLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Animated AI Thinking Dots */}
              {isTyping && (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.05] border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Mood & Exploration Chips */}
            <div className="px-3.5 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() =>
                    triggerPrompt(lang === "en" ? chip.queryEn : chip.queryBn)
                  }
                  className="shrink-0 px-2.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-cyan-400/15 border border-white/10 hover:border-cyan-400/40 text-[10px] font-mono text-slate-200 hover:text-cyan-300 transition cursor-pointer"
                >
                  {lang === "en" ? chip.labelEn : chip.labelBn}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleAiSend}
              className="p-3 border-t border-white/10 bg-[#040714] flex items-center gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Share your thoughts or ask about 3D..."
                    : "মনের কথা বলুন বা ৩ডি সম্পর্কে জিজ্ঞেস করুন..."
                }
                className="flex-1 bg-white/[0.05] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none border border-white/10 focus:border-cyan-400/60 transition"
              />
              <button
                type="submit"
                disabled={!aiInput.trim() || isTyping}
                className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 hover:brightness-110 disabled:opacity-40 transition cursor-pointer shrink-0 shadow-[0_0_15px_rgba(0,243,255,0.3)]"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setAiOpen(true)}
            className="group flex items-center gap-3 pl-2 pr-4 py-2 rounded-full bg-[#070c1f]/95 backdrop-blur-xl border border-cyan-400/40 text-white font-bold text-xs shadow-[0_10px_35px_rgba(0,243,255,0.28)] hover:border-cyan-400 hover:scale-105 transition cursor-pointer"
          >
            <ExecutiveAvatar size="md" />
            <span className="font-mono tracking-wider">XUBO AI</span>
          </button>
        )}
      </div>
    </>
  );
}