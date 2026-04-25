"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VerseCard from "@/components/VerseCard";
import VerseQuiz from "@/components/VerseQuiz";
import JapaCounter from "@/components/JapaCounter";
import CalendarSection from "@/components/CalendarSection";
import StoriesHub from "@/components/StoriesHub";
import MusicSection from "@/components/MusicSection";
import Footer from "@/components/Footer";

import { getDailyVerse } from "@/lib/verses";
import { motion, useScroll, useSpring } from "framer-motion";

import UserDashboardSection from "@/components/UserDashboardSection";
import { useAuth } from "@/components/AuthProvider";

export default function Home() {
  const dailyVerse = getDailyVerse();
  const { user } = useAuth();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-background text-white selection:bg-primary/30 min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Conditional Dashboard Section */}
        {user ? (
          <UserDashboardSection />
        ) : (
          <section className="py-24 bg-surface">
             <div className="container mx-auto px-6">
                <div className="glass p-12 rounded-[3rem] border-primary/20 text-center relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
                   <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full" />
                   
                   <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Track Your Spiritual Progress</h2>
                   <p className="text-white/60 mb-10 max-w-2xl mx-auto">
                      Join thousands of devotees tracking their daily chanting, reading, and meditation. 
                      Earn divine achievements and grow in your Bhakti journey.
                   </p>
                   <div className="flex flex-col md:flex-row gap-6 justify-center">
                      <button 
                        onClick={() => window.location.href = '/signup'}
                        className="px-10 py-4 bg-primary text-white rounded-full font-bold divine-glow hover:scale-105 transition-all"
                      >
                        Create Your Dashboard
                      </button>
                      <button className="px-10 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all">
                        Learn More
                      </button>
                   </div>
                </div>
             </div>
          </section>
        )}

        <div className="relative" id="gita">
           {/* Section Divider with Glow */}
           <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
           <VerseCard verse={dailyVerse} />
           <VerseQuiz />
        </div>

        <div id="meditation">
          <JapaCounter />
        </div>
        
        <div id="stories">
          <StoriesHub />
        </div>
        
        <div id="music">
          <MusicSection />
        </div>
        
        <div className="relative" id="calendar">
           <div className="h-px w-full bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
           <CalendarSection />
        </div>
      </main>

      <Footer />

    </div>
  );
}
