"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BookOpen, Headphones, ChevronRight, Bookmark } from "lucide-react";
import { useState } from "react";
import { useSettings } from "./SettingsProvider";

const stories = [
  {
    title: "The Chariot of the Soul",
    category: "Philosophy",
    duration: "8 min read",
    image: "/chariot.png",
    url: "https://vedabase.io/en/library/sb/4/29/18-20/",
    excerpt: "The famous allegory from Srimad Bhagavatam where the body is compared to a chariot, the senses to horses, and the soul to the passenger.",
  },
  {
    title: "Eternal Devotion",
    category: "Bhakti",
    duration: "12 min read",
    image: "/chariot.png",
    url: "https://vedabase.io/en/library/nod/1/",
    excerpt: "Exploring the characteristics of pure devotional service as described in the Nectar of Devotion (Bhakti-rasamrta-sindhu).",
  },
  {
    title: "The Yoga of Action",
    category: "Gita",
    duration: "10 min read",
    image: "/chariot.png",
    url: "https://vedabase.io/en/library/bg/3/",
    excerpt: "Lord Kṛṣṇa explains why action is better than inaction and how to perform duty without attachment.",
  },
];

const StoryCard = ({ story, i }: { story: any, i: number }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const { theme } = useSettings();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      whileHover={{ y: -10 }}
      className={`group relative h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 cursor-pointer transition-all ${
        theme === "Vedic Light" ? "bg-[#FFF5E6]" : "bg-white/5"
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={story.image} 
          alt={story.title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
        />
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
      </div>

      <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
        <span className="px-4 py-1.5 bg-black/40 backdrop-blur-xl rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-white border border-white/10 shadow-lg">
          {story.category}
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); setIsBookmarked(!isBookmarked); }}
          className={`p-2.5 backdrop-blur-xl rounded-full transition-all border border-white/10 shadow-lg ${isBookmarked ? 'bg-primary text-white border-primary scale-110' : 'bg-black/20 text-white/60 hover:text-white hover:bg-black/40'}`}
        >
          <Bookmark size={18} fill={isBookmarked ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-8 z-20">
        <div className="flex items-center gap-3 text-white/80 text-xs font-bold uppercase tracking-widest mb-4">
          <BookOpen size={14} className="text-primary" />
          {story.duration}
        </div>
        <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-white leading-tight group-hover:text-primary transition-colors">{story.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-8 line-clamp-2">
          {story.excerpt}
        </p>
        <div className="flex gap-4">
           <button 
             onClick={() => window.open(story.url, "_blank")}
             className="px-8 py-4 bg-primary text-white rounded-full font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 divine-glow"
           >
             Read Now
           </button>
           <button className="w-12 h-12 rounded-full border border-white/20 text-white flex items-center justify-center transition-all hover:border-primary hover:bg-primary/20 backdrop-blur-md">
             <Headphones size={20} />
           </button>
        </div>
      </div>

      <div className="absolute -bottom-2 -right-2 w-32 h-32 bg-primary/30 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const StoriesHub = () => {

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredStories = activeCategory === "All" 
    ? stories 
    : stories.filter(s => s.category === activeCategory);

  return (
    <section className="py-24" id="stories">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="h-1 w-12 bg-secondary mb-4 rounded-full" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold">Divine Stories</h2>
            <p className="text-white/40 mt-3">Explore the lilas and teachings of the Supreme Personality.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Philosophy", "Bhakti", "Gita"].map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 border rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCategory === cat 
                    ? "bg-primary border-primary text-white" 
                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story, i) => (
            <StoryCard key={i} story={story} i={i} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
           <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors group">
             Discover More Lilas <ChevronRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>
    </section>
  );
};

export default StoriesHub;
