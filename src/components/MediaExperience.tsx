"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Volume2 } from "lucide-react";

export default function MediaExperience() {
  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Media Experience</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Immerse yourself in high-fidelity simulations and ambient soundscapes of the deep cosmos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Video Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-3xl overflow-hidden glass border border-white/10 group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="absolute inset-0 flex items-center justify-center z-20 group-hover:scale-110 transition-transform duration-500">
              <div className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-md border border-primary/50 flex items-center justify-center neon-glow">
                <Play className="w-8 h-8 text-white fill-white" />
              </div>
            </div>
            
            <div className="absolute bottom-8 left-8 z-20">
              <span className="bg-primary/80 text-[10px] uppercase font-bold px-2 py-0.5 rounded mb-2 inline-block">Tech Demo</span>
              <h3 className="text-2xl font-bold text-white">Interstellar Propulsion Tests</h3>
            </div>

            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center" />
          </motion.div>

          {/* Audio & Sim */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 glass rounded-3xl border border-white/5 flex items-center gap-6 group hover:border-secondary/30 transition-colors cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-black transition-all">
                <Volume2 className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-white mb-1">Deep Space Ambience</h4>
                <p className="text-gray-500 text-sm">Low-frequency cosmic resonance</p>
                <div className="mt-4 flex gap-1 h-4 items-center">
                  {[...Array(20)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, 16, 4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.05 }}
                      className="w-1 bg-secondary/40 rounded-full"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 glass rounded-3xl border border-white/5 relative overflow-hidden group cursor-pointer"
            >
              <div className="relative z-10">
                <h4 className="text-xl font-bold text-white mb-2">Atmospheric Re-entry</h4>
                <p className="text-gray-400">Interactive visual particle simulation</p>
                <div className="mt-4">
                  <span className="text-secondary font-bold text-xs uppercase cursor-pointer hover:underline underline-offset-4">Launch Sim</span>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-accent/20 blur-3xl rounded-full" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
