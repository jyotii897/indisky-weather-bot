"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  CloudSun, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Search, 
  Menu,
  ChevronRight, 
  ShieldAlert,
  Loader2,
  Trash2,
  MapPin,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Knowledge Base for Indian States & UTs Weather
const WEATHER_DATA = {
  greetings: ["Namaste! I am IndiSky, your national weather companion. Which city or state can I help you with?", "Welcome to IndiSky Hub. All regional satellites are online. Ready for weather reports.", "Hello! System updated. Tracking monsoon movements across 28 states. How can I assist?"],
  states: {
    "Andhra Pradesh": "Amaravati/Visakhapatnam: 35°C. Humid. Chance of thunder towards evening.",
    "Arunachal Pradesh": "Itanagar: 22°C. Misty with light rains. Beautiful mountain weather.",
    "Assam": "Guwahati: 28°C. Heavy rainfall. Humidity: 90%. Watch for flood warnings.",
    "Bihar": "Patna: 38°C. Very Hot. Air is dry. Stay hydrated.",
    "Chhattisgarh": "Raipur: 36°C. Mostly Cloudy. Moderate humidity.",
    "Goa": "Panaji: 31°C. Tropical. Perfect for beach visits. Sea is calm.",
    "Gujarat": "Ahmedabad/Surat: 39°C. Intense heat. AQI is 140.",
    "Haryana": "Gurugram/Chandigarh: 33°C. Dust haze in the morning. Clearing by noon.",
    "Himachal Pradesh": "Shimla/Manali: 16°C. Chilly. Light snow in upper reaches. Clear skies.",
    "Jharkhand": "Ranchi: 32°C. Pleasant with occasional clouds.",
    "Karnataka": "Bengaluru/Mysuru: 24°C. Perfect weather. Partly cloudy.",
    "Kerala": "Thiruvananthapuram/Kochi: 29°C. Monsoon active. Heavy rains predicted.",
    "Madhya Pradesh": "Bhopal/Indore: 32°C. Clear skies. AQI is 112 (Moderate).",
    "Maharashtra": "Mumbai/Pune: 31°C. Humid. Localized showers expected.",
    "Manipur": "Imphal: 25°C. Cloudy with intermittent rain.",
    "Meghalaya": "Shillong: 19°C. Raining. Cherrapunji is seeing extreme precipitation.",
    "Mizoram": "Aizawl: 23°C. Clear and fresh mountain air.",
    "Nagaland": "Kohima: 21°C. Light fog in the morning. Pleasant day.",
    "Odisha": "Bhubaneswar: 34°C. Hot and Humid. Cyclone watch active for coast.",
    "Punjab": "Amritsar/Chandigarh: 32°C. Dry. Harvest season heat.",
    "Rajasthan": "Jaipur/Jodhpur: 43°C. Severe Heatwave. Level 2 Alert.",
    "Sikkim": "Gangtok: 17°C. Refreshing with light drizzle.",
    "Tamil Nadu": "Chennai/Madurai: 36°C. High humidity. Stay indoors.",
    "Telangana": "Hyderabad: 37°C. Dry heat. Normal wind speed.",
    "Tripura": "Agartala: 30°C. Humid with rain chances.",
    "Uttar Pradesh": "Lucknow/Kanpur: 35°C. Humid. Air Quality: 140 (Fair).",
    "Uttarakhand": "Dehradun/Nainital: 22°C. Pleasant. Clouds over the peaks.",
    "West Bengal": "Kolkata: 33°C. Thunderstorms possible near the coast.",
    "Jammu & Kashmir": "Srinagar: 19°C. Cool. Dal Lake visibility: 5km.",
    "Ladakh": "Leh: 12°C. Very Cold. Bright sunshine with low oxygen levels.",
    "Delhi": "New Delhi: 34°C. Mostly Sunny. AQI is 184 (Poor).",
    "Chandigarh": "Chandigarh: 30°C. Pleasant. Clear skies. AQI 80.",
  },
  advice: {
    monsoon: "The monsoon is currently advancing towards Central India. Expect heavy rains in MP and Odisha over the next 48 hours.",
    winter: "Cold wave incoming for Northern India. Delhi and Punjab will see temperatures drop to 4°C tonight.",
    clothes: "For Delhi right now, light cottons are best. For Mumbai, keep waterproof footwear ready."
  },
  default: "I have data for all Indian states. Please name a specific city or state (e.g., Delhi, Mumbai, Kerala) or ask about the 'Monsoon' or 'Heatwave'."
};

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};

export default function IndiSkyChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial greeting
    setTimeout(() => {
      const greeting: Message = {
        id: '1',
        role: 'assistant',
        content: WEATHER_DATA.greetings[0],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([greeting]);
    }, 800);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulated Thinking Delay (Slightly faster for a "utility" bot)
    setTimeout(() => {
      let responseContent = WEATHER_DATA.default;
      const lowerInput = input.toLowerCase();

      // Improved Dynamic Logic for all Indian States & UTs
      Object.keys(WEATHER_DATA.states).forEach(state => {
        if (lowerInput.includes(state.toLowerCase())) {
          responseContent = WEATHER_DATA.states[state as keyof typeof WEATHER_DATA.states];
        }
      });

      // Special handling for cities if not caught by state name
      if (lowerInput.includes('bhopal') || lowerInput.includes('indore')) responseContent = WEATHER_DATA.states["Madhya Pradesh"];
      else if (lowerInput.includes('mumbai') || lowerInput.includes('pune')) responseContent = WEATHER_DATA.states["Maharashtra"];
      else if (lowerInput.includes('bengaluru') || lowerInput.includes('bangalore')) responseContent = WEATHER_DATA.states["Karnataka"];
      else if (lowerInput.includes('chennai')) responseContent = WEATHER_DATA.states["Tamil Nadu"];
      else if (lowerInput.includes('kolkata')) responseContent = WEATHER_DATA.states["West Bengal"];
      else if (lowerInput.includes('lucknow')) responseContent = WEATHER_DATA.states["Uttar Pradesh"];
      else if (lowerInput.includes('srinagar')) responseContent = WEATHER_DATA.states["Jammu & Kashmir"];
      
      if (lowerInput.includes('monsoon')) responseContent = WEATHER_DATA.advice.monsoon;
      else if (lowerInput.includes('winter')) responseContent = WEATHER_DATA.advice.winter;
      else if (lowerInput.includes('cloth')) responseContent = WEATHER_DATA.advice.clothes;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <main className="flex h-screen w-full bg-sky-50 text-sky-900 selection:bg-sky-500 selection:text-white overflow-hidden">
      
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,_#bae6fd_0%,_transparent_70%)]"></div>
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row w-full max-w-7xl mx-auto h-full overflow-hidden">
        
        {/* Left Sidebar - Regional Dashboard */}
        <aside className="hidden lg:flex flex-col w-80 h-full p-6 bg-white shadow-xl border-r border-sky-100">
          <div className="flex items-center gap-3 mb-8">
             <div className="bg-sky-500 p-2 rounded-lg text-white shadow-lg">
                <CloudSun className="w-6 h-6" />
             </div>
             <h1 className="text-xl font-extrabold tracking-tight text-sky-900">IndiSky <span className="text-sky-500">Hub</span></h1>
          </div>

          <div className="space-y-6">
            <h2 className="text-[10px] font-bold text-sky-500 uppercase tracking-widest px-2">Live Summaries</h2>
            
            <CitySummary city="New Delhi" temp="34°C" icon={<CloudSun className="w-5 h-5 text-sky-500" />} />
            <CitySummary city="Mumbai" temp="31°C" icon={<CloudRain className="w-5 h-5 text-indigo-400" />} />
            <CitySummary city="Bengaluru" temp="24°C" icon={<CloudSun className="w-5 h-5 text-emerald-500" />} />
            
            <div className="mt-8 p-4 bg-sky-50 rounded-xl border border-sky-100">
              <div className="text-[10px] text-sky-600 font-bold uppercase mb-2">Monsoon Tracker</div>
              <div className="w-full bg-sky-200 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full w-[65%]"></div>
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-medium text-sky-700">
                <span>Phase: Active</span>
                <span>65% Covered</span>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-sky-100">
            <button className="flex items-center gap-2 text-xs font-semibold text-sky-600 hover:text-sky-900 transition-colors">
              <RefreshCw className="w-3 h-3" />
              Update National Data
            </button>
          </div>
        </aside>

        {/* Main Interface Area */}
        <section className="flex-1 flex flex-col h-full bg-white md:m-4 md:rounded-2xl shadow-2xl border border-sky-100 overflow-hidden">
          
          {/* Main Desktop Search Header (Hidden on Mobile) */}
          <header className="p-6 border-b border-sky-50 bg-white/80 backdrop-blur-md flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="lg:hidden">
                 <Menu className="w-6 h-6 text-sky-900" />
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold ring-1 ring-emerald-500/20">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                  SYSTEMS ONLINE
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-sky-50 rounded-lg text-sm font-medium text-sky-700 border border-sky-100">
                <MapPin className="w-4 h-4" />
                India Standard Time
              </div>
            </div>
          </header>

          {/* Messages Window */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed"
          >
            <AnimatePresence mode='popLayout'>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] lg:max-w-[70%]`}>
                  <div className={`
                    p-4 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${m.role === 'user' 
                      ? 'bg-sky-500 text-white rounded-tr-none' 
                      : 'bg-white border border-sky-100 text-sky-900 rounded-tl-none relative'
                    }
                  `}>
                    {m.content}
                    <div className={`mt-2 text-[9px] flex items-center gap-1 ${m.role === 'user' ? 'text-sky-100' : 'text-sky-300'} font-bold`}>
                      {m.timestamp}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-sky-50 px-4 py-3 rounded-2xl flex items-center gap-3 border border-sky-100">
                  <Loader2 className="w-4 h-4 text-sky-500 animate-spin" />
                  <span className="text-[11px] font-bold text-sky-400">SYNCING SATELLITE DATA...</span>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
            
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-6">
                  <CloudSun className="w-10 h-10 text-sky-500" />
                </div>
                <h3 className="text-xl font-bold text-sky-900">Track India's Weather</h3>
                <p className="text-sky-500 mt-2 text-sm max-w-sm px-4">Ask about any city, state, or general weather advice across the country.</p>
              </div>
            )}
          </div>

          {/* Input Area */}
          <footer className="p-6 bg-white/80 backdrop-blur-md border-t border-sky-50">
            <form onSubmit={handleSend} className="relative flex items-center gap-3 bg-sky-50 rounded-2xl p-2 px-3 focus-within:ring-2 focus-within:ring-sky-500 transition-all shadow-inner">
              <Search className="w-5 h-5 text-sky-400 ml-2" />
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about weather in Delhi, Mumbai, Kerala..."
                className="flex-1 bg-transparent border-none py-3 text-sm font-semibold placeholder:text-sky-300 text-sky-900 focus:ring-0 outline-none"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-3.5 bg-sky-500 hover:bg-sky-600 rounded-xl text-white transition-all disabled:opacity-40 disabled:scale-95 shadow-lg shadow-sky-500/30"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar scroll-smooth">
              <SuggestionChip label="Delhi AQI" onClick={() => { setInput("Check weather in Delhi"); }} />
              <SuggestionChip label="Mumbai Rain" onClick={() => { setInput("Weather in Mumbai"); }} />
              <SuggestionChip label="Monsoon Status" onClick={() => { setInput("When will monsoon arrive?"); }} />
              <SuggestionChip label="Dress Advice" onClick={() => { setInput("What should I wear in Delhi?"); }} />
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}

function CitySummary({ city, temp, icon }: { city: string, temp: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-sky-100 hover:bg-white hover:shadow-md transition-all cursor-pointer group">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
           {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-sky-900">{city}</span>
          <span className="text-[10px] text-sky-400 font-bold uppercase tracking-tight">Active Report</span>
        </div>
      </div>
      <div className="text-lg font-black text-sky-900">{temp}</div>
    </div>
  );
}

function SuggestionChip({ label, onClick }: { label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="px-4 py-2 bg-white border border-sky-100 rounded-xl text-[11px] font-bold text-sky-600 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all whitespace-nowrap shadow-sm active:scale-95"
    >
      {label}
    </button>
  );
}
