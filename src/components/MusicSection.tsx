"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, SkipBack, SkipForward, Volume2, ListMusic, Music, Heart } from "lucide-react";

const tracks = [
  { title: "Morning Bhajans", artist: "Classical Devotional", duration: "Track Preview", id: "SVuY8bfzbgM" },
  { title: "Hare Kṛṣṇa Mahamantra", artist: "Kirtan Collective", duration: "Divine Chanting", id: "N74o3G_cTAA" },
  { title: "Govindam Adi Purusham", artist: "Spiritual Beats", duration: "Pure Bliss", id: "GkXhWNEKBRA" },
  { title: "Damodarastakam", artist: "Deep Bhakti", duration: "Kartik Song", id: "1GFg-3DIcrI" },
  { title: "Narsimha Aarti", artist: "Temple Prayers", duration: "Divine Protection", id: "aw83W-y-0_A" },
  { title: "Tulsi Aarti", artist: "Daily Worship", duration: "Devotional Calm", id: "Kb_tyJSmcE4" },
  { title: "Shree Guru Vandana", artist: "Spiritual Tribute", duration: "Transcendental Grace", id: "JAEDDy_DTlQ" },
];



const MusicSection = () => {
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setActiveTrack((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setActiveTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  return (
    <section className="py-24" id="music">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
           <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
             <Music size={24} />
           </div>
           <div>
             <h2 className="text-4xl font-serif font-bold">Divine Vibrations</h2>
             <p className="text-white/40 text-sm">Listen to the transcendental sounds of devotion.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Playlist */}
          <div className="lg:col-span-2 space-y-4">
            {tracks.map((track, i) => (
              <motion.div
                key={i}
                onClick={() => { setActiveTrack(i); setIsPlaying(true); }}
                whileHover={{ x: 10 }}
                className={`p-6 rounded-[2rem] border transition-all cursor-pointer flex items-center justify-between ${
                  activeTrack === i 
                    ? "bg-primary/20 border-primary/40" 
                    : "bg-white/5 border-white/5 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={`text-lg font-serif font-bold ${activeTrack === i ? "text-primary" : "text-white/20"}`}>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg">{track.title}</h3>
                    <p className="text-sm text-white/40">{track.artist}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <span className="text-xs text-white/40 font-bold">{track.duration}</span>
                  <button 
                    onClick={(e) => e.stopPropagation()}
                    className={`${activeTrack === i ? "text-primary" : "text-white/20"} hover:text-red-500 transition-colors`}
                  >
                    <Heart size={18} fill={activeTrack === i ? "currentColor" : "none"} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Player Card */}
          <div className="lg:col-span-1">
             <div className="glass p-8 rounded-[3rem] border-white/10 sticky top-32">
                <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-primary/40 to-secondary/40 mb-8 flex items-center justify-center relative overflow-hidden group">
                   {isPlaying && (
                      <div className="absolute top-4 left-4 z-30 px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full divine-glow animate-pulse">
                        NOW PLAYING
                      </div>
                   )}
                   {isPlaying ? (
                      <iframe 
                        key={tracks[activeTrack].id}
                        width="100%" 
                        height="100%" 
                        src={`https://www.youtube.com/embed/${tracks[activeTrack].id}?autoplay=1&controls=1&modestbranding=1&rel=0&enablejsapi=1`}
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowFullScreen
                        className="absolute inset-0 z-20 bg-black"
                      ></iframe>
                   ) : (
                     <>
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all" />
                       <motion.div 
                         animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                         transition={isPlaying ? { duration: 20, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
                         className="w-32 h-32 rounded-full border-4 border-dashed border-white/20 flex items-center justify-center"
                       >
                         <div className="w-16 h-16 bg-white/10 rounded-full" />
                       </motion.div>
                       <Music size={64} className="text-white absolute z-10 opacity-50" />
                     </>
                   )}
                </div>

                <div className="text-center mb-8">
                   <h3 className="text-2xl font-serif font-bold mb-2">{tracks[activeTrack].title}</h3>
                   <p className="text-primary font-bold text-sm tracking-widest uppercase">{tracks[activeTrack].artist}</p>
                </div>

                {/* Progress */}
                <div className="mb-10">
                   <div className="w-full h-1 bg-white/10 rounded-full mb-3 relative overflow-hidden">
                      <motion.div 
                        animate={isPlaying ? { width: "100%" } : { width: "0%" }}
                        transition={isPlaying ? { duration: 300, ease: "linear" } : { duration: 0.5 }}
                        className="absolute left-0 top-0 h-full bg-primary" 
                      />
                   </div>
                   <div className="flex justify-between text-[10px] text-white/20 font-bold uppercase tracking-widest">
                      <span>{isPlaying ? "LIVE" : "00:00"}</span>
                      <span>{tracks[activeTrack].duration}</span>
                   </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-8 mb-8">
                   <button 
                     onClick={prevTrack}
                     className="text-white/40 hover:text-white transition-all"
                   >
                     <SkipBack size={24} />
                   </button>
                   <button 
                     onClick={togglePlay}
                     className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white divine-glow hover:scale-110 transition-all border-4 border-white/10"
                   >
                      {isPlaying ? (
                        <div className="flex gap-1.5">
                           <div className="w-1.5 h-6 bg-white rounded-full" />
                           <div className="w-1.5 h-6 bg-white rounded-full" />
                        </div>
                      ) : (
                        <Play size={28} fill="white" className="ml-1" />
                      )}
                   </button>
                   <button 
                     onClick={nextTrack}
                     className="text-white/40 hover:text-white transition-all"
                   >
                     <SkipForward size={24} />
                   </button>
                </div>

                <div className="flex justify-between items-center text-white/20 px-4">
                   <Volume2 size={20} />
                   <ListMusic size={20} />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MusicSection;
