"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Share2, Award, Zap, TrendingUp, Users } from "lucide-react";

export default function FeedAndCommunity() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Daily Feed */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <TrendingUp className="text-secondary" /> Daily Feed
            </h2>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">April 20, 2026</span>
          </div>

          {[1, 2].map((post) => (
            <motion.div
              key={post}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 glass rounded-[2.5rem] border border-white/5 space-y-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary p-[1px]">
                  <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center font-bold text-sm">
                    AI
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-bold">SpaceX Antigravity Lab</h4>
                  <p className="text-gray-500 text-xs">2 hours ago</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                Successful test of the Mark IV vacuum engine at zero-G. The results show a 15% increase 
                in field stability compared to previous iterations. #Antigravity #SpaceX #FutureTech
              </p>

              <div className="pt-4 flex items-center gap-6 border-t border-white/5">
                <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                  <MessageSquare className="w-4 h-4" /> 24
                </button>
                <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar: Gamification & Community */}
        <div className="space-y-8">
          {/* Progress */}
          <div className="p-8 glass bg-primary/5 rounded-[2.5rem] border border-primary/20 neon-glow relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Award className="text-primary w-8 h-8" />
                <h3 className="text-xl font-bold text-white">Your Progress</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase mb-2">
                    <span className="text-gray-500">Rank</span>
                    <span className="text-primary">Master Explorer</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[70%] bg-primary" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <Zap className="text-yellow-500 w-5 h-5" />
                    <div>
                      <p className="text-white font-bold text-sm">Daily Streak</p>
                      <p className="text-gray-500 text-[10px]">12 Days active</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-white">12</span>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
          </div>

          {/* Community */}
          <div className="p-8 glass rounded-[2.5rem] border border-white/5">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <Users className="text-secondary w-6 h-6" /> Pioneers
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10" />
                    <span className="text-gray-300 font-medium text-sm group-hover:text-white transition-colors">Explorer_{i}42</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
              ))}
              <button className="w-full py-3 glass rounded-2xl text-xs font-bold uppercase tracking-widest text-secondary hover:bg-secondary/10 transition-colors mt-4">
                Join Discussion
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
