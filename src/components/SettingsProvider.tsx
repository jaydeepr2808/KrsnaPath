"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "Divine Dark" | "Vedic Light";
type FontSize = "Small" | "Medium" | "Large";

interface SettingsContextType {
  theme: Theme;
  fontSize: FontSize;
  hapticEnabled: boolean;
  soundEnabled: boolean;
  settingsOpen: boolean;
  setTheme: (theme: Theme) => void;
  setFontSize: (size: FontSize) => void;
  setHapticEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  persistSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used within a SettingsProvider");
  return context;
};

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("Divine Dark");
  const [fontSize, setFontSize] = useState<FontSize>("Medium");
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("globalTheme") as Theme;
    const savedSize = localStorage.getItem("globalFontSize") as FontSize;
    const savedHaptic = localStorage.getItem("hapticEnabled");
    const savedSound = localStorage.getItem("soundEnabled");
    
    if (savedTheme) setTheme(savedTheme);
    if (savedSize) setFontSize(savedSize);
    if (savedHaptic !== null) setHapticEnabled(savedHaptic === "true");
    if (savedSound !== null) setSoundEnabled(savedSound === "true");
  }, []);

  // Apply Font Size to Root
  useEffect(() => {
    const root = document.documentElement;
    let sizeValue = "16px";
    if (fontSize === "Small") sizeValue = "14px";
    if (fontSize === "Large") sizeValue = "20px";
    root.style.fontSize = sizeValue;
  }, [fontSize]);

  const persistSettings = () => {
    localStorage.setItem("globalTheme", theme);
    localStorage.setItem("globalFontSize", fontSize);
    localStorage.setItem("hapticEnabled", hapticEnabled.toString());
    localStorage.setItem("soundEnabled", soundEnabled.toString());
  };

  const getThemeClass = () => {
    return theme === "Vedic Light" ? "vedic-light" : "divine-dark";
  };

  return (
    <SettingsContext.Provider value={{ 
      theme, fontSize, hapticEnabled, soundEnabled, settingsOpen, 
      setTheme, setFontSize, setHapticEnabled, setSoundEnabled, setSettingsOpen, persistSettings 
    }}>
      <div 
        className={`${getThemeClass()} min-h-screen transition-all duration-500`}
      >
        {children}
      </div>
    </SettingsContext.Provider>
  );
};

