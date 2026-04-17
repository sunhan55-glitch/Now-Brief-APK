import React, { useState, useEffect } from 'react';
import { Play, Pause, CloudRain, Sun, Cloud, Settings, Info, Umbrella, AlertCircle, Mic, Zap, Moon, Volume2, Wind, Youtube, ExternalLink, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GalaxyLogo = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-8 h-8 flex items-center justify-center p-0.5"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="galaxy-sparkle-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4BD8D0" />
            <stop offset="100%" stopColor="#306EE8" />
          </linearGradient>
          <linearGradient id="galaxy-sparkle-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#306EE8" />
            <stop offset="100%" stopColor="#1E2A8C" />
          </linearGradient>
        </defs>
        {/* Top Star */}
        <motion.path 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          d="M48 5L50 15L58 17L50 19L48 29L46 19L38 17L46 15L48 5Z" 
          fill="#4BD8D0" 
        />
        {/* Left Star */}
        <motion.path 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          d="M32 30L42 54L66 64L42 74L32 98L22 74L-2 64L22 54L32 30Z" 
          fill="url(#galaxy-sparkle-1)" 
        />
        {/* Right Star */}
        <motion.path 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          d="M74 15L86 51L122 63L86 75L74 111L62 75L26 63L62 51L74 15Z" 
          fill="url(#galaxy-sparkle-2)" 
        />
        {/* Bottom Star */}
        <motion.path 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          d="M92 78L95 86L103 89L95 92L92 100L89 92L81 89L89 86L92 78Z" 
          fill="#1E2A8C" 
        />
      </svg>
    </motion.div>
);

const GalaxyNowBriefing = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCharging, setIsCharging] = useState(true);
  const [isSnoringDetected, setIsSnoringDetected] = useState(false);
  const [fortune, setFortune] = useState<string | null>(null);
  const [isLoadingFortune, setIsLoadingFortune] = useState(false);
  const hour = new Date().getHours();

  // Time-based styling and content
  const getStyle = () => {
    if (hour >= 6 && hour < 9) {
      return { 
        gradient: 'linear-gradient(to bottom, #E3F2FD 0%, #BBDEFB 100%)', 
        title: 'Good morning', 
        krTitle: '좋은 아침입니다',
        textColor: 'text-blue-900',
        subTextColor: 'text-blue-700/70',
        cardBg: 'bg-white/40',
        btnBg: 'bg-blue-600',
        statusColor: 'text-blue-900'
      };
    } else if (hour >= 9 && hour < 17) {
      return { 
        gradient: 'linear-gradient(to bottom, #90CAF9 0%, #42A5F5 100%)', 
        title: 'Good afternoon', 
        krTitle: '즐거운 오후입니다',
        textColor: 'text-white',
        subTextColor: 'text-white/70',
        cardBg: 'bg-black/20',
        btnBg: 'bg-white',
        statusColor: 'text-white'
      };
    } else if (hour >= 17 && hour < 21) {
      return { 
        gradient: 'linear-gradient(to bottom, #FFCC80 0%, #F57C00 100%)', 
        title: 'Good evening', 
        krTitle: '편안한 저녁입니다',
        textColor: 'text-white',
        subTextColor: 'text-white/70',
        cardBg: 'bg-black/30',
        btnBg: 'bg-white',
        statusColor: 'text-white'
      };
    } else {
      return { 
        gradient: 'linear-gradient(to bottom, #1A237E 0%, #000000 100%)', 
        title: 'Good night', 
        krTitle: '평온한 밤입니다',
        textColor: 'text-white',
        subTextColor: 'text-white/60',
        cardBg: 'bg-[#2A303C]/70',
        btnBg: 'bg-white',
        statusColor: 'text-white'
      };
    }
  };

  const style = getStyle();

  const fetchFortune = async () => {
    setIsLoadingFortune(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "사용자의 오늘 하루 운세를 3줄 정도로 재미있고 긍정적으로 알려줘. 삼성 갤럭시 AI 느낌의 세련된 문체를 사용해줘. 점성술이나 사주보다는 '운명적인 행운'에 집중해줘.",
        config: {
            systemInstruction: "당신은 갤럭시 스마트폰의 지능형 비서입니다. 친절하고 전문적이며 미래지향적인 톤으로 답변하세요.",
        }
      });
      setFortune(response.text || "오늘은 당신의 날입니다! 빛나는 행운이 가득할 거예요.");
    } catch (error) {
      console.error("Fortune fetch error:", error);
      setFortune("별들이 당신을 비추고 있습니다. 오늘은 무엇이든 가능한 날이에요.");
    } finally {
      setIsLoadingFortune(false);
    }
  };

  useEffect(() => {
    fetchFortune();
  }, []);

  const briefText = `${style.title}! Start your day with this briefing. ${style.krTitle}! 오늘 서울은 대체로 맑으며 최고 기온은 21도로 예상됩니다. 오전 중에는 선선하니 얇은 외투를 챙기시고, 저녁에 예정된 약속에 늦지 않게 대중교통 정보를 미리 확인하세요.`;

  const toggleSpeech = () => {
    if (typeof window === 'undefined') return;
    if (!isPlaying) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(briefText);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.9;
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(!isPlaying);
  };

  const hourlyForecast = [
    { time: '8 AM', icon: <Cloud className={`w-5 h-5 ${hour < 9 ? 'text-blue-600' : 'text-gray-400'}`} />, temp: '39°' },
    { time: '9 AM', icon: <CloudRain className="w-5 h-5 text-blue-400" />, temp: '39°' },
    { time: '10 AM', icon: <Sun className="w-5 h-5 text-yellow-400" />, temp: '41°' },
    { time: '11 AM', icon: <Sun className="w-5 h-5 text-yellow-500" />, temp: '42°' },
    { time: '12 PM', icon: <Sun className="w-5 h-5 text-yellow-500" />, temp: '44°' },
    { time: '1 PM', icon: <Sun className="w-5 h-5 text-yellow-600" />, temp: '45°' },
  ];

  return (
    <div 
      className={`h-screen w-screen max-w-[480px] mx-auto ${style.textColor} selection:bg-blue-500/30 flex flex-col relative overflow-hidden font-sans transition-all duration-1000`}
      style={{ background: style.gradient }}
    >
      {/* 1. Mobile Status Bar */}
      <div className={`flex justify-between items-center px-8 pt-4 pb-2 z-20 ${style.statusColor}`}>
        <span className="text-sm font-semibold">11:06</span>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 flex items-center justify-center">
            <div className={`w-3.5 h-3.5 border ${style.statusColor === 'text-white' ? 'border-white/60' : 'border-black/40'} rounded-sm relative`}>
              <div className={`absolute right-[-2px] top-1/2 -translate-y-1/2 w-0.5 h-1.5 ${style.statusColor === 'text-white' ? 'bg-white/60' : 'bg-black/40'} rounded-tr-sm rounded-br-sm`} />
              <div className={`absolute inset-[1px] ${style.statusColor === 'text-white' ? 'bg-white' : 'bg-black'} rounded-[1px] w-[80%]`} />
            </div>
          </div>
          <span className="text-[10px] font-bold">43</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-8 pb-32">
        {/* Galaxy AI Stars Decor & Voice Button */}
        <div className="mt-6 mb-8 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center p-2 rounded-full w-fit"
          >
            <GalaxyLogo />
          </motion.div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleSpeech}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
              isPlaying 
                ? 'bg-blue-600 text-white animate-pulse' 
                : `${style.cardBg} ${style.textColor} border border-white/20 hover:bg-white/20`
            }`}
          >
            <Mic size={18} className={isPlaying ? 'animate-bounce' : ''} />
          </motion.button>
        </div>

        {/* Header Section */}
        <div className="mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-medium tracking-tight mb-3"
          >
            {style.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${style.subTextColor} text-lg font-light mb-8`}
          >
            Start your day with this briefing.
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`opacity-80 text-[15px] leading-relaxed`}
          >
            Partly cloudy. Highs in the upper 40s and lows in the mid 20s.
          </motion.p>
        </div>

        {/* Main Briefing Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`${style.cardBg} rounded-[40px] p-8 backdrop-blur-3xl border border-white/10 shadow-2xl space-y-8`}
        >
          {/* Hourly Forecast Grid */}
          <div className="grid grid-cols-6 gap-2">
            {hourlyForecast.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3">
                <span className={`text-[10px] opacity-60 font-medium whitespace-nowrap`}>{item.time}</span>
                {item.icon}
                <span className="text-sm font-semibold">{item.temp}</span>
              </div>
            ))}
          </div>

          <div className="h-px bg-white/10 w-full" />

          {/* Alerts & Insights */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className={`text-[11px] opacity-60 font-medium uppercase tracking-wider mb-1.5`}>Grab an Umbrella!</span>
              <span className={`text-[15px] font-medium ${hour < 17 && hour >= 6 ? 'text-blue-900' : 'text-blue-100'}`}>Rain possible around 9:00 AM</span>
            </div>
            
            <div className="flex flex-col">
              <span className={`text-[11px] opacity-60 font-medium uppercase tracking-wider mb-1.5`}>Today's Temperature</span>
              <span className={`text-[15px] font-medium opacity-80`}>Today's temperatures will be lower than yesterday</span>
            </div>
          </div>
        </motion.div>

        {/* AI Fortune Widget (Compact) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`${style.cardBg} mt-4 rounded-[32px] p-6 backdrop-blur-3xl border border-white/10 shadow-xl overflow-hidden`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-gradient-to-br from-[#4BD8D0] to-[#306EE8] rounded flex items-center justify-center">
                <Sparkles size={12} className="text-white" />
              </div>
              <span className="text-xs font-bold tracking-tight opacity-80 uppercase">Galaxy Fortune</span>
            </div>
            <button 
                onClick={fetchFortune}
                disabled={isLoadingFortune}
                className={`p-1.5 rounded-full hover:bg-white/10 transition-colors ${isLoadingFortune ? 'animate-spin opacity-50' : 'opacity-30'}`}
            >
              <RefreshCw size={12} />
            </button>
          </div>

          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {isLoadingFortune ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-1.5"
                >
                  <div className="h-3 w-3/4 bg-white/10 rounded animate-pulse" />
                  <div className="h-3 w-full bg-white/10 rounded animate-pulse" />
                </motion.div>
              ) : (
                <motion.div 
                  key="content"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <p className="text-[14px] leading-snug font-medium opacity-90 italic">
                    "{fortune}"
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] font-bold text-blue-400 capitalize tracking-widest opacity-60">GenAI Powered</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Samsung Health Section - Previously removed, now Sleep is next */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${style.cardBg} mt-6 rounded-[40px] p-8 backdrop-blur-3xl border border-white/10 shadow-2xl overflow-hidden`}
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-indigo-500 rounded-md flex items-center justify-center">
                <Moon size={14} className="text-white" />
              </div>
              <span className="text-sm font-semibold tracking-wide">Sleep Analysis</span>
            </div>
            {isCharging && (
              <div className="flex items-center gap-1.5 bg-yellow-400/20 px-3 py-1 rounded-full border border-yellow-400/30">
                <Zap size={10} className="text-yellow-400 fill-yellow-400" />
                <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-tight">Charging</span>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs opacity-50 font-medium mb-1">Snore Detection</span>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isSnoringDetected ? 'bg-red-500 animate-pulse' : 'bg-green-500 opacity-50'}`} />
                  <span className="text-sm font-medium">
                    {isSnoringDetected ? 'Snoring Detected' : 'Monitoring sounds...'}
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <Volume2 size={20} className={isSnoringDetected ? 'text-red-400' : 'opacity-30'} />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <div className="flex flex-col">
                <span className="text-xs opacity-50 font-medium mb-1">Sleep Breathing</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                  <span className="text-sm font-medium">Stable (98%)</span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                <Wind size={20} className="text-cyan-400" />
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] opacity-60 font-bold uppercase tracking-widest">Sleep Coaching</span>
                <span className="text-[10px] text-indigo-400 font-bold bg-indigo-400/10 px-2 py-0.5 rounded">AI Insights</span>
              </div>
              <p className="text-sm leading-relaxed opacity-90">
                {hour >= 21 || hour < 6 
                  ? "측정 중입니다. 충전기를 연결하면 코골이 녹음 기능이 더 정확하게 작동합니다."
                  : "Charging your watch and phone together provides the most accurate sleep data."}
              </p>
            </div>
            
            <button 
              onClick={() => setIsSnoringDetected(!isSnoringDetected)}
              className="w-full py-3 rounded-2xl bg-white/10 text-xs font-bold hover:bg-white/20 transition-all border border-white/5"
            >
              {isSnoringDetected ? 'Stop Detection' : 'Test Snore Detection'}
            </button>
          </div>
        </motion.div>

        {/* YouTube Favorites Widget (New) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`${style.cardBg} mt-6 rounded-[40px] p-8 backdrop-blur-3xl border border-white/10 shadow-2xl overflow-hidden`}
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 rounded-md flex items-center justify-center">
                <Youtube size={14} className="text-white" fill="white" />
              </div>
              <span className="text-sm font-semibold tracking-wide">Favorite Videos</span>
            </div>
            <button className="flex items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-bold uppercase tracking-tight">Open App</span>
              <ExternalLink size={10} />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start group">
              <div className="relative flex-shrink-0 w-32 aspect-video bg-black/40 rounded-xl overflow-hidden border border-white/5">
                <img 
                  src="https://picsum.photos/seed/tech1/320/180" 
                  alt="Video thumbnail" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                    <Play size={14} fill="white" className="text-white translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-1 right-1 px-1 bg-black/80 rounded text-[9px] font-bold">12:45</div>
              </div>
              <div className="flex flex-col gap-1.5 pt-1">
                <h3 className="text-sm font-medium leading-tight line-clamp-2">Galaxy AI: The Future of Mobile Innovation</h3>
                <span className="text-[10px] opacity-40 font-medium italic">Samsung Global • 1.2M views</span>
              </div>
            </div>

            <div className="flex gap-4 items-start group">
              <div className="relative flex-shrink-0 w-32 aspect-video bg-black/40 rounded-xl overflow-hidden border border-white/5">
                <img 
                  src="https://picsum.photos/seed/tech2/320/180" 
                  alt="Video thumbnail" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                    <Play size={14} fill="white" className="text-white translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-1 right-1 px-1 bg-black/80 rounded text-[9px] font-bold">8:20</div>
              </div>
              <div className="flex flex-col gap-1.5 pt-1">
                <h3 className="text-sm font-medium leading-tight line-clamp-2">Morning Yoga for Mindful Energy & Presence</h3>
                <span className="text-[10px] opacity-40 font-medium italic">Wellness Daily • 450K views</span>
              </div>
            </div>

            <div className="pt-2">
              <button className="w-full py-3 rounded-2xl bg-white/5 text-[11px] font-bold hover:bg-white/10 transition-all border border-white/5 text-center uppercase tracking-widest">
                See More Recommendations
              </button>
            </div>
          </div>
        </motion.div>

        {/* Footer text */}
        <div className="mt-12 mb-8">
          <p className="text-sm opacity-50 font-light leading-relaxed text-center px-4">
            Learn how to make more content appear in your Now brief.
          </p>
        </div>

        {/* Stay up to date card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${style.cardBg} rounded-[32px] p-6 border border-white/5 flex items-center gap-5 mb-8`}
        >
          <div className="w-14 h-20 bg-black/10 rounded-xl border border-white/10 flex items-center justify-center p-2">
             <div className="w-full h-full bg-gradient-to-b from-blue-500/40 to-blue-500/10 rounded-lg border border-blue-500/30 flex items-end justify-center pb-2">
               <div className="w-3 h-0.5 bg-blue-400 rounded-full" />
             </div>
          </div>
          <span className="text-base font-medium opacity-80 flex-1 leading-tight">Stay up to date with Now brief</span>
        </motion.div>

        {/* Settings & Info Icons */}
        <div className="flex justify-end gap-6 mb-12">
          <button className="opacity-40 hover:opacity-100 transition-opacity">
            <Info size={24} strokeWidth={1.5} />
          </button>
          <button className="opacity-40 hover:opacity-100 transition-opacity">
            <Settings size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Android Navigation Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-black flex justify-around items-center px-12 z-50">
        {/* Back Button (III) */}
        <div className="flex gap-1 items-center justify-center">
          <div className="w-[3px] h-4 bg-gray-500 rounded-full" />
          <div className="w-[3px] h-4 bg-gray-500 rounded-full" />
          <div className="w-[3px] h-4 bg-gray-500 rounded-full" />
        </div>
        {/* Home Button (Circle) */}
        <div className="w-3.5 h-3.5 border-2 border-gray-500 rounded-full" />
        {/* Back Arrow (<) */}
        <div className="w-2.5 h-4 flex items-center justify-center">
           <svg viewBox="0 0 10 20" className="w-full h-full text-gray-500 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <polyline points="2 18 8 10 2 2" />
           </svg>
        </div>
      </div>

      <style>{`
        ::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default function App() {
  return <GalaxyNowBriefing />;
}
