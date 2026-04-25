"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sliders, RefreshCw, Box } from "lucide-react";

export default function InteractiveLab() {
  const [gravity, setGravity] = useState(1);
  const [isAntigravity, setIsAntigravity] = useState(false);

  return (
    <section className="py-24 px-4 bg-primary/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Interactive Lab</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Test the laws of physics. Toggle antigravity and observe how mass behaves in different force fields.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="glass rounded-[3rem] aspect-square relative overflow-hidden border border-white/5 flex items-center justify-center">
            {/* The "Experiment" Area */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={isAntigravity ? "anti" : "grav"}
                animate={{ 
                  y: isAntigravity ? [-50, 50, -50] : [150, 140, 150],
                  rotate: isAntigravity ? [0, 360] : [0, 10, 0]
                }}
                transition={{ 
                  y: { duration: isAntigravity ? 4 : 2, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: isAntigravity ? 10 : 2, repeat: Infinity, ease: "linear" }
                }}
                className={`relative z-10 w-32 h-32 flex items-center justify-center rounded-3xl border ${isAntigravity ? "border-secondary neon-glow-cyan" : "border-white/20"} glass transition-colors duration-500`}
              >
                <Box className={`w-12 h-12 ${isAntigravity ? "text-secondary" : "text-gray-400"}`} />
                <div className={`absolute -top-3 -right-3 text-[10px] font-bold px-2 py-1 rounded ${isAntigravity ? "bg-secondary text-black" : "bg-white/10 text-white"}`}>
                  {isAntigravity ? "FLOAT" : "FIXED"}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center text-xs text-gray-500 uppercase tracking-widest font-bold">
              <span>Sensor Active</span>
              <span className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full animate-pulse ${isAntigravity ? "bg-secondary" : "bg-red-500"}`} />
                Live Data
              </span>
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-8 glass rounded-3xl border border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <Sliders className="text-primary" />
                <h3 className="text-2xl font-bold text-white">Parameters</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-gray-400 text-sm font-medium">Gravitational Force (G)</label>
                    <span className="text-white font-bold">{gravity.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.01"
                    value={gravity}
                    onChange={(e) => setGravity(parseFloat(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <span className="text-white font-medium">Antigravity Mode</span>
                  <button
                    onClick={() => setIsAntigravity(!isAntigravity)}
                    className={`w-14 h-8 rounded-full relative transition-colors duration-300 ${isAntigravity ? "bg-secondary" : "bg-white/20"}`}
                  >
                    <motion.div
                      animate={{ x: isAntigravity ? 24 : 4 }}
                      className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                    />
                  </button>
                </div>

                <button 
                  onClick={() => {setGravity(1); setIsAntigravity(false);}}
                  className="w-full py-4 glass border border-white/10 rounded-2xl text-white font-bold hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Reset Simulation
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 glass rounded-3xl border border-white/5">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Velocity</p>
                <p className="text-2xl font-bold text-white">{isAntigravity ? "0.42 m/s" : "0.00 m/s"}</p>
              </div>
              <div className="p-6 glass rounded-3xl border border-white/5">
                <p className="text-gray-500 text-xs font-bold uppercase mb-1">Stability</p>
                <p className={`text-2xl font-bold ${isAntigravity ? "text-green-500" : "text-white"}`}>{isAntigravity ? "98.2%" : "N/A"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
