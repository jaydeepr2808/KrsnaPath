"use client";

import React from "react";
import { motion } from "framer-motion";
import { Settings, Home, Book, Music, Ghost } from "lucide-react";
import { useSettings } from "./SettingsProvider";

const SideNav = () => {
  const { setSettingsOpen } = useSettings();

  const icons = [
    { icon: Home, label: "Home", id: "top" },
    { icon: Book, label: "Gita", id: "gita" },
    { icon: Music, label: "Music", id: "music" },
    { icon: Ghost, label: "Mala", id: "meditation" },

  ];

  const scrollToSection = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });

    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed left-0 top-0 h-full w-20 z-[60] flex flex-col items-center py-10 hidden md:flex border-r border-white/5 bg-background/20 backdrop-blur-sm">
      <div className="flex-1 flex flex-col gap-10">
        {icons.map((item, i) => (
          <button 
            key={i}
            onClick={() => scrollToSection(item.id)}
            className="p-3 text-white/20 hover:text-primary transition-all hover:scale-110 relative group"
          >
            <item.icon size={22} />
            <span className="absolute left-full ml-4 px-2 py-1 bg-primary text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <button 
        onClick={() => setSettingsOpen(true)}
        className="p-4 text-white/20 hover:text-primary transition-all hover:rotate-90 group"
        title="Session Settings"
      >
        <Settings size={24} />
      </button>
    </div>
  );
};

export default SideNav;
