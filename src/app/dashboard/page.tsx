"use client";

import React, { useEffect, useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/components/AuthProvider";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, limit, getDocs, onSnapshot, doc } from "firebase/firestore";
import { motion } from "framer-motion";
import { Ghost, Trophy, TrendingUp, Award, Clock } from "lucide-react";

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

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    if (!user) return;

    // Real-time listener for User Profile Stats
    const unsubStats = onSnapshot(doc(db, "user_stats", user.uid), (docSnap) => {
      if (docSnap.exists()) {
        setStats(docSnap.data() as UserStats);
      }
    });

    return () => unsubStats();
  }, [user]);

  // Derived metrics for UI consistency
  const avgQuizScore = (stats?.wisdomHistory?.length ?? 0) > 0 
    ? (stats!.wisdomHistory.filter((i) => i.type === "quiz").reduce((acc, item) => acc + (item.score || 0), 0) / 
       stats!.wisdomHistory.filter((i) => i.type === "quiz").length).toFixed(1)
    : "0";

  return (
    <ProtectedRoute>
      <div className="min-h-screen pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
               <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Award size={20} />
               </div>
               <span className="text-xs font-bold uppercase tracking-widest text-primary">Live Spiritual Analytics</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
              Divine Progress: <span className="text-primary">{user?.displayName?.split(' ')[0]}</span>
            </h1>
            <p className="text-white/40">Real-time sync from your Japa and Wisdom activities.</p>
          </motion.div>

          {/* Stats Overview - Updated to match landing page */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { label: "Total Rounds", value: stats?.totalRounds || 0, icon: Ghost, color: "text-primary", bg: "bg-primary/10" },
              { label: "Avg Wisdom", value: `${avgQuizScore}/10`, icon: Trophy, color: "text-accent", bg: "bg-accent/10" },
              { label: "Bhakti Streak", value: `${stats?.bhaktiStreak || 1} Days`, icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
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
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 blur-3xl rounded-full group-hover:bg-primary/10 transition-colors" />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Japa History */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-serif font-bold flex items-center gap-3">
                 <Ghost className="text-primary" size={24} /> 
                 Recent Chanting
              </h2>
              <div className="space-y-4">
                {(stats?.recentChanting?.length ?? 0) > 0 ? stats!.recentChanting.slice(-10).reverse().map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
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
                  </div>
                )) : (
                  <p className="text-center py-10 text-white/20 text-sm border border-dashed border-white/5 rounded-3xl">No japa logs found. Start chanting!</p>
                )}
              </div>
            </motion.div>

            {/* Wisdom History */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-serif font-bold flex items-center gap-3">
                 <Trophy className="text-accent" size={24} /> 
                 Wisdom Scores
              </h2>
              <div className="space-y-4">
                {(stats?.wisdomHistory?.length ?? 0) > 0 ? stats!.wisdomHistory.slice(-10).reverse().map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                    <div>
                      <p className="font-bold text-sm">{log.type === 'quiz' ? 'Gita Quiz' : 'Verse Learned'}</p>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-medium">
                        {new Date(log.date).toLocaleDateString()}
                      </p>
                    </div>
                    {log.type === 'quiz' && (
                      <p className="text-2xl font-serif font-bold text-accent">{log.score}/{log.total}</p>
                    )}
                  </div>
                )) : (
                  <p className="text-center py-10 text-white/20 text-sm border border-dashed border-white/5 rounded-3xl">No quiz scores found. Take a quiz!</p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
