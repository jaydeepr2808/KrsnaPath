"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, History, Award, Settings, Save } from "lucide-react";
import { useSettings } from "./SettingsProvider";
import { useAuth } from "./AuthProvider";
import { saveChantingSession } from "@/lib/firebaseService";

const JapaCounter = () => {
  const [count, setCount] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [showParticle, setShowParticle] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { hapticEnabled, soundEnabled } = useSettings();
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);

  const [tempStats, setTempStats] = useState({
    targetRounds: 16,
    beadsPerRound: 108,
  });
  
  const [stats, setStats] = useState({
    targetRounds: 16,
    beadsPerRound: 108,
  });

  const playChime = () => {
    if (typeof window === "undefined") return;
    if (!window.AudioContext && !(window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) return;
    try {
      const AudioCtx = window.AudioContext || (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch (e) {
      console.error("Audio Synthesis failed", e);
    }
  };

  const handleIncrement = () => {
    if (count === stats.beadsPerRound - 1) {
      setCount(0);
      const newRounds = rounds + 1;
      setRounds(newRounds);
      
      // Auto-save completed round to Firebase for real-time analytics
      if (user) {
        console.log("Auto-saving completed round...");
        saveChantingSession(user.uid, 1, 0);
      }
      
      if (soundEnabled) {
        playChime();
      }
    } else {
      setCount(count + 1);
    }
    
    if (hapticEnabled && typeof window !== "undefined" && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
    
    setShowParticle(true);
    setTimeout(() => setShowParticle(false), 500);
  };

  const handleSaveSession = async () => {
    if (!user) {
      alert("Please login to save your spiritual progress.");
      return;
    }
    if (rounds === 0 && count === 0) {
      alert("Nothing to save yet! Start chanting.");
      return;
    }

    setIsSaving(true);
    try {
      await saveChantingSession(user.uid, rounds, count);
      alert("Divine session saved to your dashboard!");
      setCount(0);
      setRounds(0);
    } catch (err) {
      console.error("Error saving japa log:", err);
      alert("Failed to save session. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm("Reset current round?")) {
      setCount(0);
    }
  };

  const saveStats = () => {
    setStats(tempStats);
    setSettingsOpen(false);
    setCount(0);
  };

  return (
    <section className="py-24 relative bg-surface/50" id="meditation">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Digital Japa Mala</h2>
            <p className="text-white/60 mb-8 max-w-md leading-relaxed">
              Focus your mind on the divine sound. Chant the Mahamantra 
              and track your progress in a peaceful, distraction-free environment.
            </p>

            <div className="space-y-6">
              {[
                { label: "Rounds Completed", value: `${rounds}/${stats.targetRounds}`, icon: Award, color: "text-accent" },
                { label: "Beads in Round", value: `${count}/${stats.beadsPerRound}`, icon: History, color: "text-primary" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 border-l-4 border-l-primary/40 text-left">
                  <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest font-bold">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <div className="flex gap-4 flex-1">
                <button 
                  onClick={handleReset}
                  className="p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all text-white/40 hover:text-white"
                >
                  <RefreshCw size={24} />
                </button>
                <button 
                  onClick={() => { setTempStats(stats); setSettingsOpen(true); }}
                  className="flex-1 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/10 transition-all font-sans"
                >
                  <Settings size={20} className="text-primary" />
                  Goal
                </button>
              </div>
              <button 
                onClick={handleSaveSession}
                disabled={isSaving}
                className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 divine-glow hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                <Save size={20} />
                {isSaving ? "Saving..." : "Save Session"}
              </button>
            </div>
          </motion.div>

          <div className="relative flex items-center justify-center">
             <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full" />
             
             <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative z-10 w-full max-w-[450px] aspect-square rounded-[3rem] glass p-1 gap-1 border-white/10 shadow-2xl flex flex-col overflow-hidden"
             >
                <div className="p-6 flex justify-between items-center border-b border-white/5 bg-white/5">
                  <div className="text-left font-sans">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Meditation Mode</h3>
                    <p className="text-2xl font-serif font-bold text-white">Hare Kṛṣṇa Mantra</p>
                  </div>
                </div>

                <div 
                  className="flex-1 flex flex-col items-center justify-center relative cursor-pointer group"
                  onClick={handleIncrement}
                >
                   <div className="absolute top-10 left-0 w-full text-center px-6 pointer-events-none">
                      <p className="text-xs text-white/30 uppercase tracking-[0.3em] font-bold mb-2">Chant</p>
                      <motion.p 
                        key={count}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-lg md:text-xl font-medium text-white/90"
                      >
                        Hare Kṛṣṇa Hare Kṛṣṇa <br />
                        Kṛṣṇa Kṛṣṇa Hare Hare <br />
                        Hare Rāma Hare Rāma <br />
                        Rāma Rāma Hare Hare
                      </motion.p>
                   </div>

                   <div className="relative">
                      <motion.div
                        whileTap={{ scale: 0.9 }}
                        className="w-48 h-48 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center divine-glow relative z-20"
                      >
                         <span className="text-6xl font-bold text-white drop-shadow-lg">{count}</span>
                      </motion.div>
                      
                      <AnimatePresence>
                        {showParticle && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 1 }}
                            animate={{ scale: 2, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 border-4 border-primary rounded-full"
                          />
                        )}
                      </AnimatePresence>
                   </div>

                   <p className="absolute bottom-10 text-xs text-white/30 font-bold uppercase tracking-[0.4em] group-hover:text-primary transition-colors">Tap to Count</p>
                </div>

                <div className="w-full bg-white/5 p-4 border-t border-white/5">
                   <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">
                     <span>Progress</span>
                     <span>{Math.round((count/stats.beadsPerRound)*100)}%</span>
                   </div>
                   <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(count/stats.beadsPerRound)*100}%` }}
                        className="h-full bg-gradient-to-r from-primary to-accent"
                      />
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>

      {/* Local Goal Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md glass border border-white/10 p-10 rounded-[3rem] z-[101] shadow-2xl"
            >
              <h3 className="text-3xl font-serif font-bold mb-8">Session Goal</h3>
              
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-3">Target Rounds Goal</label>
                  <input 
                    type="number"
                    value={tempStats.targetRounds}
                    onChange={(e) => setTempStats({...tempStats, targetRounds: parseInt(e.target.value)})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white font-bold outline-none focus:border-primary transition-all"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 block mb-3">Beads Per Round</label>
                  <div className="flex gap-2">
                    {[27, 54, 108].map(num => (
                      <button 
                        key={num}
                        onClick={() => setTempStats({...tempStats, beadsPerRound: num})}
                        className={`flex-1 py-3 rounded-xl border font-bold transition-all ${tempStats.beadsPerRound === num ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-white/40'}`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button 
                    onClick={() => setSettingsOpen(false)}
                    className="flex-1 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all text-white/60"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={saveStats}
                    className="flex-1 py-4 bg-primary text-white rounded-full font-bold text-sm uppercase tracking-widest divine-glow"
                  >
                    Save Goal
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default JapaCounter;
