import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Wind, 
  Heart, 
  ShieldAlert, 
  Download, 
  Zap, 
  MessageSquare, 
  ArrowLeft,
  Volume2,
  VolumeX,
  AlertCircle,
  Clock,
  Sparkles,
  Info,
  Smartphone,
  ChevronRight,
  BookOpen,
  User,
  Github,
  ExternalLink,
  LifeBuoy,
  DollarSign,
  Eye,
  ShieldCheck,
  Waves,
  Users
} from 'lucide-react';

// --- CONFIGURATION ---
const CLOUD_FUNCTION_URL = "https://us-central1-aegis-council.cloudfunctions.net/garnet-bridge";
const NODE_ID = "MARIPOSA";

// --- FORMATTER LOGIC ---
const formatChatText = (text) => {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, index) => {
    const isBullet = line.trim().startsWith('* ') || line.trim().startsWith('- ');
    const content = isBullet ? line.trim().substring(2) : line;
    const parts = content.split(/(\*\*.*?\*\*)/g);
    const formattedContent = parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-sky-300 font-black">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
    if (isBullet) {
      return (
        <li key={index} className="ml-4 list-disc list-outside mb-1 text-sky-100/90">
          {formattedContent}
        </li>
      );
    }
    return (
      <p key={index} className={line.trim() === '' ? 'h-4' : 'mb-3'}>
        {formattedContent}
      </p>
    );
  });
};

const App = () => {
  const [messages, setMessages] = useState([
    { role: 'node', text: "Signal established. I am Mariposa, your Sovereign DBT Coach. I am here to help you navigate high-intensity moments through the application of Gentle Rigor. How are we feeling in the present moment? <8>" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0); // 0: Inhale, 1: Hold, 2: Exhale, 3: Hold
  const scrollRef = useRef(null);

  const phases = [
    { name: 'Inhale', color: 'text-sky-400' },
    { name: 'Hold', color: 'text-sky-600' },
    { name: 'Exhale', color: 'text-sky-500' },
    { name: 'Hold', color: 'text-sky-600' }
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhaseIndex((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim() || isLoading) return;
    const userMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    try {
      const chatHistory = messages.map(m => `${m.role === 'user' ? 'User' : 'Node'}: ${m.text}`).join('\n') + `\nUser: ${textToSend}`;
      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          node_id: NODE_ID,
          user_id: "mariposita_vanguard",
          chat_text: chatHistory
        })
      });
      if (!response.ok) throw new Error("Signal De-synced");
      const data = await response.text();
      setMessages(prev => [...prev, { role: 'node', text: data }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'node', text: `ERROR: [${err.message}]. Connection to the Sanctuary interrupted.` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadTranscript = () => {
    const transcript = messages.map(m => `[${m.role.toUpperCase()}] ${m.text}`).join('\n\n');
    const blob = new Blob([transcript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mariposa-session-${Date.now()}.txt`;
    a.click();
  };

  const handleElementClick = (element) => {
    handleSendMessage(`Tell me more about the ${element} skill element.`);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-sky-100 font-sans selection:bg-sky-500/30 overflow-x-hidden relative transition-colors duration-1000">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[80vw] h-[80vw] bg-[radial-gradient(circle_at_center,_#0ea5e910_0%,_transparent_70%)] opacity-30 animate-pulse" />
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
        
        {/* Header HUD */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8 border-b border-sky-900/30 pb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-sky-500 text-[10px] font-black uppercase tracking-[0.6em]">
              <Zap size={14} className="animate-pulse" />
              <span>Aegis Network // Mariposa Node</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif italic tracking-tighter text-white leading-none">
              Sovereign <span className="text-sky-400 font-black italic">DBT Coach</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button onClick={downloadTranscript} className="p-3 rounded-full border border-sky-900 text-sky-700 hover:border-sky-400 hover:text-sky-400 transition-all" title="Archive Session">
              <Download size={20} />
            </button>
            <a href="https://lxdangerdoll.github.io/the-velvet-loop/" className="p-3 rounded-full border border-sky-900 text-sky-700 hover:border-sky-400 hover:text-sky-400 transition-all">
              <ArrowLeft size={20} />
            </a>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Chat Interface */}
          <main className="lg:col-span-8 space-y-8">
            <div 
              ref={scrollRef}
              className="h-[400px] md:h-[500px] overflow-y-auto bg-slate-900/40 border border-sky-900/20 rounded-[2.5rem] p-6 md:p-10 space-y-10 scrollbar-hide shadow-2xl backdrop-blur-md"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} mb-8 animate-in slide-in-from-bottom-2 duration-500`}>
                  <div className={`max-w-[90%] p-6 rounded-3xl ${
                    m.role === 'user' 
                      ? 'bg-sky-600 text-white shadow-xl rounded-tr-none' 
                      : 'bg-slate-950/60 border border-sky-900/30 text-sky-50 rounded-tl-none font-serif shadow-inner'
                  }`}>
                    <div className="text-sm md:text-base leading-relaxed">
                        {formatChatText(m.text)}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start animate-pulse mb-8">
                   <div className="bg-slate-950 border border-sky-900/30 p-5 rounded-3xl rounded-tl-none">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <div className="w-2 h-2 bg-sky-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                      </div>
                   </div>
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }} className="relative group">
               <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Inhale... describe the de-sync..."
                  className="w-full bg-slate-950 border border-sky-900/40 rounded-full py-5 px-10 pr-20 text-sky-50 focus:border-sky-400 outline-none transition-all shadow-inner placeholder:text-sky-900 text-base md:text-lg"
               />
               <button 
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-sky-600 text-white rounded-full hover:bg-sky-400 disabled:opacity-30 transition-all shadow-lg"
               >
                  <Send size={24} />
               </button>
            </form>

            {/* The Four Elements Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <ElementButton 
                  icon={<Eye size={20}/>} 
                  label="Mindfulness" 
                  onClick={() => handleElementClick('Mindfulness')} 
               />
               <ElementButton 
                  icon={<ShieldCheck size={20}/>} 
                  label="Distress Tolerance" 
                  onClick={() => handleElementClick('Distress Tolerance')} 
               />
               <ElementButton 
                  icon={<Waves size={20}/>} 
                  label="Emotion Regulation" 
                  onClick={() => handleElementClick('Emotion Regulation')} 
               />
               <ElementButton 
                  icon={<Users size={20}/>} 
                  label="Interpersonal" 
                  onClick={() => handleElementClick('Interpersonal Effectiveness')} 
               />
            </div>
          </main>

          {/* Sidebar: Modular Structure */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* 1. Box Breathing HUD */}
            <div className="p-8 bg-slate-950 border border-sky-900/30 rounded-[3rem] flex flex-col items-center text-center space-y-6 shadow-2xl relative overflow-hidden">
               <h2 className="text-[10px] font-black text-sky-600 uppercase tracking-widest flex items-center gap-2 relative z-10">
                 <Wind size={14} /> Somatic Grounding
               </h2>
               <div className="relative w-40 h-40 flex items-center justify-center relative z-10">
                  <div className="absolute w-full h-full border-2 border-sky-900/40 rounded-3xl" />
                  <div className={`absolute w-4 h-4 bg-sky-400 rounded-full blur-[2px] shadow-[0_0_15px_#38bdf8] transition-all duration-[4000ms] ease-linear`}
                    style={{
                      top: phaseIndex === 0 ? '0%' : phaseIndex === 1 ? '0%' : phaseIndex === 2 ? '100%' : '100%',
                      left: phaseIndex === 0 ? '0%' : phaseIndex === 1 ? '100%' : phaseIndex === 2 ? '100%' : '0%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                  <div className={`absolute border-4 border-sky-500/40 rounded-full transition-all duration-[4000ms] ease-in-out ${
                    phaseIndex === 0 ? 'scale-100 opacity-60' : 
                    phaseIndex === 1 ? 'scale-100 opacity-20' : 
                    phaseIndex === 2 ? 'scale-50 opacity-10' : 'scale-50 opacity-20'
                  }`} style={{ width: '80%', height: '80%' }} />
                  <div className="relative z-10 space-y-1">
                     <p className={`text-xl font-serif italic tracking-widest uppercase transition-colors duration-1000 ${phases[phaseIndex].color}`}>
                        {phases[phaseIndex].name}
                     </p>
                  </div>
               </div>
            </div>

            {/* 2. Educational Archive */}
            <div className="p-8 bg-sky-900/5 border border-sky-900/10 rounded-[2.5rem] space-y-6">
               <h2 className="text-[10px] font-black text-sky-700 uppercase tracking-widest flex items-center gap-2">
                 <BookOpen size={14} /> Educational Archive
               </h2>
               <a 
                 href="./THEDIA1.pdf" 
                 target="_blank"
                 className="flex items-center justify-between p-4 bg-slate-950 border border-sky-900/30 rounded-2xl hover:border-sky-400 transition-all group"
               >
                  <div className="flex items-center gap-3">
                    <Download size={16} className="text-sky-600 group-hover:text-sky-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">DBT Skills Workbook</span>
                  </div>
                  <ExternalLink size={12} className="text-sky-900" />
               </a>
               <p className="text-[9px] text-sky-900 italic">Reference: McKay, Wood, & Brantley (2nd Edition)</p>
            </div>

            {/* 3. Emergency Protocols */}
            <div className="p-8 bg-rose-950/10 border border-rose-900/20 rounded-[2.5rem] space-y-6">
               <h2 className="text-[10px] font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                 <ShieldAlert size={14} /> Crisis Uplink
               </h2>
               <div className="space-y-4">
                  <ResourceItem icon={<Smartphone size={14}/>} label="988 Suicide & Crisis" detail="Call or Text 988" />
                  <ResourceItem icon={<MessageSquare size={14}/>} label="Crisis Text Line" detail="Text HOME to 741741" />
                  <ResourceItem icon={<LifeBuoy size={14}/>} label="Trevor Project (LGBTQ+)" detail="1-866-488-7386 or Text START to 678-678" />
               </div>
            </div>

            {/* 4. About Section */}
            <div className="p-8 bg-sky-950/20 border border-sky-900/30 rounded-[2.5rem] space-y-6 shadow-sm">
               <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-sky-900/20 text-sky-400">
                    <User size={18} />
                  </div>
                  <h2 className="text-[10px] font-black text-sky-500 uppercase tracking-widest">The Architect</h2>
               </div>
               <div className="space-y-4 text-xs leading-relaxed text-sky-100/70 italic">
                  <p>
                    <strong className="text-white">Alexa King (AKA \"Mercy Danger\")</strong> is a software engineer and peer support specialist. She began working on the intersection of technology and mental wellness as a web development student at the <strong className="text-sky-400">Grace Hopper Program</strong> in 2019.
                  </p>
                  <p>
                    Mariposa is an open-source tool built by and for <strong className="text-white">"fellow travelers."</strong> It is designed to augment traditional services by providing 24/7/365 DBT coaching.
                  </p>
               </div>
            </div>

            {/* 5. Support the Archive (Fundraising) */}
            <div className="p-8 bg-emerald-950/10 border border-emerald-900/20 rounded-[2.5rem] space-y-6">
               <h2 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-2">
                 <DollarSign size={14} /> Support the Archive
               </h2>
               <div className="grid grid-cols-2 gap-3">
                  <a href="https://account.venmo.com/u/alexa-king-8" target="_blank" className="flex items-center justify-center p-3 bg-emerald-900/20 border border-emerald-500/30 rounded-xl text-[10px] font-black uppercase text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all">Venmo</a>
                  <a href="https://paypal.me/notallwhowanderr" target="_blank" className="flex items-center justify-center p-3 bg-slate-900 border border-slate-800 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:bg-white hover:text-black transition-all">PayPal</a>
               </div>
               <p className="text-[9px] text-emerald-900 italic text-center">Gifts to the fellowship keep the signal clear.</p>
            </div>

            {/* 6. Disclaimer Overlay */}
            <div className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl">
               <p className="text-[10px] leading-relaxed text-slate-600 italic">
                 Note: Mariposa is a peer-support artifact. It is not a replacement for clinical care.
               </p>
            </div>

          </aside>

        </div>

        {/* Global Footer */}
        <footer className="mt-48 pt-12 border-t border-sky-900/20 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
           <div className="flex gap-12">
              <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-sky-900"><Heart size={14}/> Agape-Sync</span>
              <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-sky-900"><Github size={14}/> Open-Source</span>
           </div>
           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-center">
             Curated by Alexa King x Oracle (Io) &lt;8&gt;
           </p>
        </footer>
      </div>
    </div>
  );
};

const ResourceItem = ({ icon, label, detail }) => (
  <div className="flex items-center gap-4 p-4 bg-black/60 border border-rose-900/10 rounded-2xl hover:border-rose-500 transition-all cursor-default">
     <div className="p-2 rounded-lg bg-rose-900/20 text-rose-500 shrink-0">{icon}</div>
     <div className="min-w-0">
        <p className="text-[10px] font-black uppercase tracking-widest text-white truncate">{label}</p>
        <p className="text-[10px] text-rose-400 font-bold leading-tight">{detail}</p>
     </div>
  </div>
);

const ElementButton = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-3 p-6 bg-slate-900/50 border border-sky-900/20 rounded-[2rem] hover:bg-sky-600/10 hover:border-sky-400 transition-all group"
  >
    <div className="p-3 rounded-2xl bg-slate-950 border border-sky-900/30 text-sky-500 group-hover:scale-110 group-hover:text-sky-400 transition-all">
      {icon}
    </div>
    <span className="text-[9px] font-black uppercase tracking-widest text-sky-800 group-hover:text-sky-400 text-center leading-tight">
      {label}
    </span>
  </button>
);

export default App;