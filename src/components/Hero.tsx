"use client";

import { motion } from "framer-motion";
import { Play, Sparkles, BookOpen, Heart } from "lucide-react";
import Image from "next/image";
import { useAuth } from "./AuthProvider";
import Link from "next/link";

const Hero = () => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,153,51,0.1),transparent_70%)]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full translate-y-1/3 -translate-x-1/4" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full w-fit mb-6">
            <Sparkles size={14} className="text-primary" />
            <span className="text-[10px] uppercase tracking-widest font-bold text-primary">Discover Eternal Wisdom</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-6">
            Connect with <br />
            <span className="text-primary">Kṛṣṇa</span> Within
          </h1>
          
          <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
            Experience the divine journey of bhakti through meditation, chanting, 
            and the ancient wisdom of Bhagavad Gita. Your path to spiritual 
            consciousness starts here.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('meditation')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-primary text-white rounded-full font-bold flex items-center gap-3 divine-glow group transition-all"
            >
              Start Chanting
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
                <Play size={14} fill="white" />
              </div>
            </motion.button>
            
            {!user ? (
              <Link href="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/5 border border-white/20 text-white rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  Create Your Dashboard
                  <Sparkles size={18} className="text-primary" />
                </motion.button>
              </Link>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white/5 border border-white/20 text-white rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-3"
              >
                View Your Progress
                <Sparkles size={18} className="text-primary" />
              </motion.button>
            )}
          </div>


          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden bg-surface">
                  <div className="w-full h-full bg-gradient-to-br from-primary/40 to-secondary/40" />
                </div>
              ))}
            </div>
            <p className="text-sm text-white/40">
              <span className="text-white font-bold">10,000+</span> seekers joined this week
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Main Visual - A divine representation or a glowing diya/temple-like element */}
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full h-full flex items-center justify-center"
            >
              <div className="w-[80%] h-[80%] rounded-full border border-primary/20 p-8 glass flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-accent/30 p-12 flex items-center justify-center relative">
                    <div className="relative w-full h-full overflow-hidden rounded-full border-4 border-primary/40 shadow-[0_0_50px_rgba(255,153,51,0.3)] bg-black/40">
                       <Image 
                         src="/chariot.png" 
                         alt="Krishna Chariot" 
                         fill
                         className="object-contain p-4 scale-125"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    </div>
                    
                    {/* Floating Symbols */}
                    <motion.div 
                      animate={{ y: [0, -10, 0], opacity: [0.4, 0.8, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute -top-6 left-1/2 -translate-x-1/2 text-primary"
                    >
                      <Sparkles size={32} />
                    </motion.div>
                </div>
              </div>
            </motion.div>
            
            {/* Spinning Rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
          </div>
        </motion.div>
      </div>

      {/* Floating Particles Container (CSS handled in globals.css) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Scroll to Wisdom</span>
        <div className="w-5 h-8 border border-white/30 rounded-full p-1">
          <div className="w-1 h-2 bg-primary rounded-full scroll-indicator mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
