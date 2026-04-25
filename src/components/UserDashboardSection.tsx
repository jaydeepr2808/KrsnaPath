"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { motion } from "framer-motion";
import { Ghost, Trophy, TrendingUp, Award, Clock, Star } from "lucide-react";

interface UserStats {
  totalRounds: number;
  monthlyRounds: number;
  bhaktiStreak: number;
  wisdomHistory: Array<{
    type: "quiz" | "read";
    score?: number;
    total?: number;
    date: string;
    reference?: string;
  }>;
  recentChanting: Array<{
    rounds: number;
    beads: number;
    date: string;
  }>;
}

const UserDashboardSection = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    if (!user) return;

    // Real-time listener for User Profile
    const unsub = onSnapshot(doc(db, "user_stats", user.uid), (docSnap) => {
      if (docSnap.exists()) {
        setStats(docSnap.data() as UserStats);
      }
    });

    return () => unsub();
  }, [user]);

  if (!user) return null;

  // Derived metrics
  const avgQuizScore = (stats?.wisdomHistory?.length ?? 0) > 0 
    ? (stats!.wisdomHistory.filter((i) => i.type === "quiz").reduce((acc, item) => acc + (item.score || 0), 0) / 
       stats!.wisdomHistory.filter((i) => i.type === "quiz").length).toFixed(1)
    : "0";

  const wisdomProgress = stats?.wisdomHistory?.length || 0;

  return (
    <section className="py-24 relative bg-surface/30 border-t border-white/5" id="dashboard">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Award size={20} />
             </div>
             <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Spiritual Analytics</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Divine Progress: <span className="text-primary">{user?.displayName?.split(' ')[0]}</span>
          </h2>
          <p className="text-white/40">Real-time sync from your Japa and Wisdom activities.</p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { label: "Total Rounds", value: stats?.totalRounds || 0, icon: Ghost, color: "text-primary", bg: "bg-primary/10" },
            { label: "Avg Wisdom", value: `${avgQuizScore}/10`, icon: Trophy, color: "text-accent", bg: "bg-accent/10" },
            { label: "Bhakti Streak", value: `${stats?.bhaktiStreak || 1} Days`, icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[2.5rem] border-white/10 flex items-center gap-6 group hover:border-primary/30 transition-all relative overflow-hidden"
            >
              <div className={`w-16 h-16 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={32} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">{stat.label}</p>
                <p className="text-3xl font-serif font-bold">{stat.value}</p>
              </div>
              {/* Subtle Animated Background Pulse */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 blur-3xl rounded-full group-hover:bg-primary/10 transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Recent Chanting */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold flex items-center gap-3">
               <Ghost className="text-primary" size={24} /> 
               Recent Chanting (Last 7)
            </h3>
            <div className="space-y-4">
              {(stats?.recentChanting?.length ?? 0) > 0 ? stats!.recentChanting.slice(-7).reverse().map((log, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={idx} 
                  className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold">
                      {log.rounds}
                    </div>
                    <div>
                      <p className="font-bold text-sm">Session: {log.rounds} Rounds</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">
                         {new Date(log.date).toLocaleDateString()} • {log.beads} Beads
                      </p>
                    </div>
                  </div>
                  <Clock size={16} className="text-white/10 group-hover:text-primary transition-colors" />
                </motion.div>
              )) : null}
              {!(stats?.recentChanting?.length) && <p className="text-white/20 text-sm py-10 text-center border border-dashed border-white/5 rounded-3xl">No sessions recorded.</p>}
            </div>
          </div>

          {/* Wisdom Progress */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold flex items-center gap-3">
               <Star className="text-accent" size={24} /> 
               Wisdom Progress
            </h3>
            <div className="glass p-8 rounded-[2rem] border-white/5 mb-6">
               <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-white/40 mb-3">
                  <span>Level: Gita Learner</span>
                  <span>{wisdomProgress}/50 Points</span>
               </div>
               <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(wisdomProgress * 2, 100)}%` }}
                    className="h-full bg-gradient-to-r from-accent to-yellow-500" 
                  />
               </div>
            </div>
            
            <div className="space-y-4">
              {(stats?.wisdomHistory?.length ?? 0) > 0 ? stats!.wisdomHistory.slice(-5).reverse().map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                  <div>
                    <p className="font-bold text-sm">{item.type === 'quiz' ? 'Gita Quiz' : 'Verse Learned'}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">
                      {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                  {item.type === 'quiz' && (
                    <p className="text-2xl font-serif font-bold text-accent">{item.score}/{item.total}</p>
                  )}
                </div>
              )) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserDashboardSection;
