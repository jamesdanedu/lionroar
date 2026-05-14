/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, Camera, Sparkles, Play, Volume2 } from "lucide-react";

export default function App() {
  const [image, setImage] = useState<string | null>(null);
  const [isRoaring, setIsRoaring] = useState(false);
  const [isCinematicMode, setIsCinematicMode] = useState(false);
  const [zoom, setZoom] = useState(1.5); 
  const [position, setPosition] = useState({ x: 75, y: 35 }); 
  const [jawLine, setJawLine] = useState(55); // Percentage from top
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Standard Lion Roar sound
    audioRef.current = new Audio("https://raw.githubusercontent.com/rafael-m-silva/mgm-intro-parody/master/assets/mgm_roar.mp3");
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setZoom(1.5);
      };
      reader.readAsDataURL(file);
    }
  };

  const playSequence = () => {
    if (!image) return;
    setIsCinematicMode(true);
    
    // Auto-roar shortly after transition starts
    setTimeout(() => {
      triggerRoar();
    }, 1000);

    // End cinematic mode after 5 seconds
    setTimeout(() => {
      setIsCinematicMode(false);
    }, 5500);
  };

  const triggerRoar = () => {
    if (!image) return;
    setIsRoaring(true);
    
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }

    setTimeout(() => setIsRoaring(false), 2500);
  };

  return (
    <div className="min-h-screen bg-black text-neutral-100 font-sans flex flex-col items-center justify-center p-4 overflow-hidden">
      
      {/* 🎬 CINEMATIC FULLSCREEN MODE overlay */}
      <AnimatePresence>
        {isCinematicMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
              className="w-full max-w-4xl px-8"
            >
              <LogoDisplay 
                image={image} 
                isRoaring={isRoaring} 
                zoom={zoom} 
                position={position} 
                jawLine={jawLine}
                cinematic={true} 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Studio UI */}
      <div className="relative z-10 w-full max-w-4xl space-y-12">
        <header className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif font-black tracking-tighter bg-gradient-to-b from-amber-100 via-amber-500 to-amber-900 bg-clip-text text-transparent italic"
          >
            St Mary's
          </motion.h1>
          <p className="text-neutral-500 font-bold tracking-[0.6em] text-[10px] uppercase">
            Edenderry Cinema Production
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Logo Window */}
          <div className="space-y-6">
            <LogoDisplay 
              image={image} 
              isRoaring={isRoaring} 
              zoom={zoom} 
              position={position} 
              jawLine={jawLine}
              onClick={triggerRoar}
            />
            <div className="flex items-center justify-center gap-4 text-neutral-600 text-[10px] uppercase tracking-widest font-bold">
               <Volume2 size={14} className="text-amber-500/50" />
               Audio Playback Enabled
            </div>
          </div>

          {/* Setup Panel */}
          <div className="bg-neutral-900/60 p-8 rounded-3xl border border-white/5 backdrop-blur-xl space-y-8 shadow-2xl">
            {!image ? (
              <div className="text-center space-y-6 py-10">
                <div className="w-24 h-24 mx-auto rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 mb-4 animate-pulse">
                  <Camera size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black uppercase italic tracking-wider">Cast Your Star</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed max-w-xs mx-auto">
                    Download the photo you shared and upload it here to swap the lion for our leading lady.
                  </p>
                </div>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-black font-black uppercase tracking-widest transition-all shadow-xl shadow-amber-900/40"
                >
                  Upload Production Photo
                </button>
              </div>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500/80">Camera Configuration</h4>
                  <ControlItem label="Zoom / Lens" value={zoom} min={1} max={5} onChange={setZoom} />
                  <ControlItem label="Stage X" value={position.x} min={0} max={100} onChange={(v: number) => setPosition(p => ({ ...p, x: v }))} />
                  <ControlItem label="Stage Y" value={position.y} min={0} max={100} onChange={(v: number) => setPosition(p => ({ ...p, y: v }))} />
                  <ControlItem label="Jaw Line" value={jawLine} min={0} max={100} onChange={setJawLine} />
                </div>

                <div className="space-y-4 pt-4">
                  <button 
                    onClick={playSequence}
                    className="w-full py-5 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-black font-black uppercase tracking-widest transition-all shadow-2xl shadow-amber-500/30 active:scale-95 flex items-center justify-center gap-3"
                  >
                    <Play size={20} fill="currentColor" />
                    ACTION! (Play Video)
                  </button>
                  <div className="flex gap-4">
                     <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-400 font-bold text-[10px] uppercase tracking-widest transition-all border border-white/5"
                    >
                      New Photo
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

      <footer className="mt-20 opacity-20 hover:opacity-100 transition-opacity">
        <p className="text-neutral-500 text-[9px] uppercase tracking-[0.8em] font-black italic">
          Cinema Parody • MGM Style • v2.0
        </p>
      </footer>
    </div>
  );
}

function LogoDisplay({ image, isRoaring, zoom, position, jawLine, cinematic, onClick }: any) {
  const headStyle = {
    width: '100%',
    height: '100%',
    backgroundImage: `url(${image})`,
    backgroundSize: `${zoom * 100}%`,
    backgroundPosition: `${position.x}% ${position.y}%`,
    backgroundRepeat: 'no-repeat' as const,
    filter: `sepia(0.3) contrast(1.2) brightness(1.1) saturate(1.5)`,
    clipPath: `inset(0 0 ${100 - jawLine}% 0)`,
  };

  const jawStyle = {
    width: '100%',
    height: '100%',
    backgroundImage: `url(${image})`,
    backgroundSize: `${zoom * 100}%`,
    backgroundPosition: `${position.x}% ${position.y}%`,
    backgroundRepeat: 'no-repeat' as const,
    filter: `sepia(0.3) contrast(1.2) brightness(1.1) saturate(1.5)`,
    clipPath: `inset(${jawLine}% 0 0 0)`,
  };

  return (
    <div 
      className={`relative aspect-square mx-auto flex items-center justify-center transition-all duration-700 ${cinematic ? 'scale-110 drop-shadow-[0_0_100px_rgba(245,158,11,0.2)]' : 'max-w-md'}`}
      onClick={onClick}
    >
      <AnimatePresence>
        {isRoaring && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.5, scale: 1.5 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-amber-500/20 blur-[100px] rounded-full"
          />
        )}
      </AnimatePresence>

      <motion.div
        animate={isRoaring ? { 
          scale: [1, 1.1, 1, 1.05, 1],
          rotate: [0, -1, 1, -0.5, 0],
          filter: ["brightness(1)", "brightness(1.4)", "brightness(1)"]
        } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className={`relative w-full h-full cursor-pointer overflow-hidden rounded-full border-4 border-amber-900/30 bg-neutral-900 shadow-2xl ${isRoaring ? 'shadow-amber-500/50' : 'shadow-black/50'}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {image ? (
            <div className="w-full h-full relative">
              {/* Lion Face Base */}
              <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                {/* Head (Upper Half) */}
                <motion.div 
                  style={headStyle}
                  animate={isRoaring ? {
                    y: [0, -5, 0],
                    scale: [1, 1.05, 1]
                  } : {}}
                />
                {/* Jaw (Lower Half) */}
                <motion.div 
                  style={jawStyle}
                  className="absolute inset-0"
                  animate={isRoaring ? {
                    y: [0, 25, 20, 22, 0], 
                    rotateX: [0, 15, 10, 12, 0], 
                    scale: [1, 1.2, 1.1, 1.15, 1]
                  } : {}}
                  transition={{ duration: 1.5, times: [0, 0.2, 0.5, 0.8, 1] }}
                />
                
                {/* Lion Face Makeup Overlays */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-60">
                   <svg viewBox="0 0 100 100" className="w-full h-full">
                      {/* Whiskers */}
                      <g className="stroke-white/30" strokeWidth="0.2">
                        <line x1="45" y1="52" x2="30" y2="50" />
                        <line x1="45" y1="53" x2="30" y2="53" />
                        <line x1="45" y1="54" x2="30" y2="56" />
                        
                        <line x1="55" y1="52" x2="70" y2="50" />
                        <line x1="55" y1="53" x2="70" y2="53" />
                        <line x1="55" y1="54" x2="70" y2="56" />
                      </g>
                      {/* Lion Nose */}
                      <path d="M 48,50 Q 50,52 52,50 L 51,51 Q 50,52 49,51 Z" fill="rgba(0,0,0,0.4)" />
                      
                      {/* Roar Eyes Glow */}
                      <AnimatePresence>
                        {isRoaring && (
                          <motion.g 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                             <circle cx="42" cy="42" r="1.5" fill="#f59e0b" className="blur-sm" />
                             <circle cx="58" cy="42" r="1.5" fill="#f59e0b" className="blur-sm" />
                          </motion.g>
                        )}
                      </AnimatePresence>
                   </svg>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-neutral-800">
              <Camera size={cinematic ? 120 : 64} strokeWidth={0.5} />
            </div>
          )}
          
          {/* Edge shadow */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_30px_rgba(0,0,0,0.8)] z-20 pointer-events-none" />
        </div>

        {/* Text Pop Over */}
        <AnimatePresence>
          {isRoaring && (
            <motion.div
              initial={{ opacity: 0, scale: 0.2, rotate: -20 }}
              animate={{ opacity: 1, scale: [1, 2.5, 2], rotate: 0 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none"
            >
              <h2 className="text-8xl md:text-9xl font-black italic text-amber-500 drop-shadow-[4px_4px_0px_black] uppercase tracking-tighter">
                ROAR!
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        {/* GOLD SVG OVERLAY & MANE */}
        <svg 
          viewBox="0 0 400 400" 
          className="absolute inset-0 w-full h-full pointer-events-none z-30 drop-shadow-[0_0_25px_rgba(0,0,0,0.9)]"
        >
          <defs>
            <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff7ed" />
              <stop offset="25%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#b45309" />
              <stop offset="75%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            
            <radialGradient id="maneGrad">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="80%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </radialGradient>
            
            <path id="curve" d="M 60,200 A 140,140 0 1,1 340,200" fill="transparent" />
          </defs>

          {/* Furry Mane Background */}
          <motion.g
            animate={isRoaring ? { scale: 1.05 } : { scale: 1 }}
          >
             <circle 
                cx="200" cy="200" r="145" 
                fill="url(#maneGrad)" 
                className="opacity-40"
              />
              {/* Decorative mane strands */}
              {[...Array(72)].map((_, i) => (
                <rect 
                  key={i}
                  x="199" y="15" width="2" height={30 + Math.random() * 20}
                  fill="#78350f"
                  transform={`rotate(${i * 5} 200 200)`}
                  className="opacity-20"
                />
              ))}
          </motion.g>

          {/* Golden Ribbon Ring */}
          <circle 
            cx="200" cy="200" r="140" 
            fill="transparent" 
            stroke="url(#gold)" 
            strokeWidth="30"
            className="opacity-95"
          />
          
          {/* Film Slots */}
          {[...Array(36)].map((_, i) => (
            <rect 
              key={i}
              x="196" y="45" width="8" height="15"
              fill="#000"
              transform={`rotate(${i * 10} 200 200)`}
              className="opacity-60"
            />
          ))}

          {/* Text: St Mary's Edenderry */}
          <text className="font-serif font-black fill-amber-300 drop-shadow-lg italic">
            <textPath href="#curve" startOffset="50%" textAnchor="middle" style={{ fontSize: '2.4rem', letterSpacing: '0.02em' }}>
              St Mary's Edenderry
            </textPath>
          </text>

          {/* Footer Ribbon Widget */}
          <g>
            <path 
              d="M 120,310 Q 200,360 280,310" 
              stroke="url(#gold)" 
              strokeWidth="20" 
              fill="transparent" 
              className="drop-shadow-lg"
            />
            <text 
              x="200" y="340" 
              textAnchor="middle" 
              className="fill-black font-black text-[10px] uppercase tracking-[0.4em] italic pt-1"
            >
              Ars Gratia Artis
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

function ControlItem({ label, value, min, max, onChange }: any) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <label className="text-[9px] uppercase font-black text-neutral-500 tracking-widest">{label}</label>
        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">{value.toFixed(1)}</span>
      </div>
      <input 
        type="range" min={min} max={max} step={max > 10 ? 1 : 0.1}
        value={value} onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-amber-500 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
      />
    </div>
  );
}
