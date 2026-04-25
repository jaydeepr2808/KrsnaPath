"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "./AuthProvider";
import { markVerseAsRead } from "@/lib/firebaseService";
import { Copy, Share2, Heart, BookOpen, ChevronRight, Check } from "lucide-react";

interface VerseProps {
  sanskrit: string;
  transliteration: string;
  translation: string;
  explanation: string;
  reference: string;
}

const VerseCard = ({ verse }: { verse: VerseProps }) => {
  const [isRead, setIsRead] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const { user } = useAuth();

  const handleMarkRead = async () => {
    if (!user) {
      alert("Please login to track your wisdom progress!");
      return;
    }
    setIsRead(true);
    await markVerseAsRead(user.uid, verse.reference);
  };

  const redirectToVedabase = () => {
    // Assuming reference is like "BG 1.1" -> parse to 1/1
    const parts = verse.reference.replace("BG ", "").split(".");
    const url = `https://vedabase.io/en/library/bg/${parts[0]}/${parts[1]}/`;
    window.open(url, "_blank");
  };
  return (
    <section className="py-24 relative overflow-hidden" id="daily-verse">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <div className="w-12 h-1 bg-primary rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center">Daily Bhagavad Gita Verse</h2>
          <p className="text-white/40 mt-4 text-center max-w-lg">
            Ancient wisdom for the modern soul. Reflect on today&apos;s timeless teachings.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="glass rounded-3xl p-8 md:p-12 relative group divine-glow"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/10">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">{verse.reference}</span>
              <div className="flex gap-4">
                <button className="text-white/40 hover:text-primary transition-colors"><Copy size={18} /></button>
                <button className="text-white/40 hover:text-primary transition-colors"><Share2 size={18} /></button>
                <button 
                  onClick={() => setLiked(!liked)}
                  className={`transition-colors ${liked ? 'text-red-500' : 'text-white/40 hover:text-red-500'}`}
                >
                  <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>

            {/* Sanskrit */}
            <div className="mb-8 text-center">
              <h3 className="text-2xl md:text-3xl font-serif text-accent italic leading-relaxed mb-4">
                {verse.sanskrit}
              </h3>
              <p className="text-white/60 font-medium italic text-sm md:text-base">
                {verse.transliteration}
              </p>
            </div>

            {/* Meaning */}
            <div className="mb-10 bg-white/5 rounded-2xl p-6 md:p-10 border border-white/5">
              <div className="flex gap-4 items-start mb-4">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <BookOpen size={20} className="text-primary" />
                </div>
                <h4 className="text-xl font-bold font-serif">The Meaning</h4>
              </div>
              <p className="text-lg text-white/80 leading-relaxed italic">
                &quot;{verse.translation}&quot;
              </p>
            </div>

            {/* Explanation */}
            <div className="mb-8">
              <h4 className="text-primary font-bold mb-3 uppercase text-xs tracking-widest">Practical Application</h4>
              <p className="text-white/50 leading-relaxed">
                {verse.explanation}
              </p>
            </div>

            {/* Action */}
            <div className="flex flex-wrap gap-4 items-center justify-between pt-8 border-t border-white/10">
              <div className="flex gap-4">
                <button 
                  onClick={handleMarkRead}
                  className={`px-8 py-3 rounded-full text-xs font-bold transition-all border uppercase tracking-widest flex items-center gap-2 ${isRead ? 'bg-green-500 border-green-500 text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                >
                  {isRead ? <Check size={14} /> : null}
                  {isRead ? "Read & Learned" : "Mark as Read"}
                </button>
                <button 
                  onClick={() => setIsSaved(!isSaved)}
                  className={`px-8 py-3 rounded-full text-xs font-bold transition-all border uppercase tracking-widest ${isSaved ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'}`}
                >
                  {isSaved ? "Verse Saved" : "Save Verse"}
                </button>
              </div>
              <button 
                onClick={redirectToVedabase}
                className="text-sm font-bold text-primary flex items-center gap-2 group hover:underline"
              >
                Read on Vedabase <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VerseCard;
