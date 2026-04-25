"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "./SettingsProvider";
import { X } from "lucide-react";

const GlobalSettingsModal = () => {
  const { 
    theme, setTheme, 
    fontSize, setFontSize, 
    hapticEnabled, setHapticEnabled,
    soundEnabled, setSoundEnabled,
    settingsOpen, setSettingsOpen, 
    persistSettings 
  } = useSettings();

  if (!settingsOpen) return null;

  return (
    <AnimatePresence>
      {settingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSettingsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm glass border border-white/10 p-10 rounded-[3rem] shadow-2xl z-10 overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-3xl font-serif font-bold">Session Settings</h3>
              <button 
                onClick={() => setSettingsOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-8">
              {/* Font Size Section */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 block mb-4">Preferred Font Size</label>
                <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/5">
                  {["Small", "Medium", "Large"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size as any)}
                      className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all ${
                        fontSize === size 
                          ? "bg-primary text-white shadow-lg" 
                          : "text-white/40 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Section */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 block mb-4">Visual Theme</label>
                <div className="grid grid-cols-2 gap-3">
                  {["Divine Dark", "Vedic Light"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t as any)}
                      className={`py-4 px-6 rounded-2xl border flex flex-col gap-2 transition-all ${
                        theme === t 
                          ? "border-primary bg-primary/10 text-white" 
                          : "border-white/5 bg-white/5 text-white/40 hover:border-white/20"
                      }`}
                    >
                      <span className="text-sm font-bold">{t}</span>
                      <div className="flex gap-1">
                        <div className={`w-3 h-3 rounded-full ${t === 'Divine Dark' ? 'bg-[#0A0B10]' : 'bg-[#FFF9F2] border border-black/10'}`} />
                        <div className={`w-3 h-3 rounded-full ${t === 'Divine Dark' ? 'bg-[#FF9933]' : 'bg-[#E67E22]'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>


              {/* Footer Actions */}
              <div className="pt-8 border-t border-white/10 flex gap-4">
                <button
                  onClick={() => setSettingsOpen(false)}
                  className="flex-1 py-4 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    persistSettings();
                    setSettingsOpen(false);
                  }}
                  className="flex-1 py-4 bg-primary text-white rounded-full text-xs font-bold uppercase tracking-widest divine-glow hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Save & Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GlobalSettingsModal;
