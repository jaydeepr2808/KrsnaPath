"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, User, Bell } from "lucide-react";
import Link from "next/link";
import { useSettings } from "./SettingsProvider";

import { auth } from "@/lib/firebase";
import { useAuth } from "./AuthProvider";
import { signOut } from "firebase/auth";

const JagannathLogo = () => (
  <div className="relative w-12 h-12 flex items-center justify-center">
    <div className="absolute w-11 h-11 bg-black rounded-full border-2 border-white/10" />
    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-[3px] border-red-600 flex items-center justify-center">
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
    <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-[3px] border-red-600 flex items-center justify-center">
      <div className="w-2 h-2 bg-black rounded-full" />
    </div>
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-2 h-4 border-2 border-white border-t-0 rounded-b-full">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[2px] h-2 bg-red-600" />
    </div>
    <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-6 h-[2px] bg-red-600 rounded-full" style={{ borderRadius: '0 0 100% 100%' }} />
  </div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { setSettingsOpen, settingsOpen } = useSettings();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  const navLinks = [
    { name: "Meditation", href: "#meditation" },
    { name: "Gita", href: "#gita" },
    { name: "Stories", href: "#stories" },
    { name: "Calendar", href: "#calendar" },
    { name: "Music", href: "#music" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-3 bg-background/80 backdrop-blur-xl border-b border-white/10" : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <JagannathLogo />
          <span className="text-xl font-serif font-bold tracking-tighter text-white group-hover:text-primary transition-colors">
            KRSNA <br /> <span className="text-[10px] tracking-[0.3em] font-sans opacity-50 block -mt-1 uppercase">Spiritual Hub</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Icons */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="text-white/70 hover:text-primary transition-colors">
            <Search size={20} />
          </button>
          <button 
            onClick={() => setSettingsOpen(true)}
            className={`transition-colors ${settingsOpen ? 'text-primary' : 'text-white/70 hover:text-primary'}`}
          >
            <Bell size={20} />
          </button>
          {user ? (
            <div className="flex items-center gap-4">
               <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all">
                 <User size={18} className="text-primary" />
                 <span className="text-sm font-medium text-white">Dashboard</span>
               </Link>
               <button onClick={handleLogout} className="text-xs text-white/40 hover:text-primary transition-colors uppercase tracking-widest font-bold">Logout</button>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-full divine-glow hover:scale-105 transition-all">
              <User size={18} />
              <span className="text-sm font-bold uppercase tracking-widest">Login</span>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass border-b border-white/10 py-8 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-serif text-white hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex gap-6">
                  <Search size={24} className="text-white/70" />
                  <Bell size={24} className="text-white/70" />
                </div>
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-6 py-2 bg-primary text-white rounded-full font-medium"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-6 py-2 bg-primary text-white rounded-full font-medium"
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
