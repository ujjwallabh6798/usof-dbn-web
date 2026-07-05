"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type FontScale = 0.9 | 1.0 | 1.1 | 1.2;

interface FontSizeContextType {
  fontScale: FontScale;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined);

const STORAGE_KEY = "dbn-font-scale";
const MIN_SCALE: FontScale = 0.9;
const MAX_SCALE: FontScale = 1.2;
const SCALE_STEP = 0.1;

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [fontScale, setFontScale] = useState<FontScale>(1.0);

  // Initialize from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = parseFloat(saved);
      if (parsed >= MIN_SCALE && parsed <= MAX_SCALE) {
        setFontScale(parsed as FontScale);
      }
    }
  }, []);

  // Update HTML root font size whenever scale changes
  useEffect(() => {
    // We use root font-size so all rem units scale proportionally!
    document.documentElement.style.fontSize = `${fontScale * 16}px`;
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, fontScale.toString());
  }, [fontScale]);

  const increaseFontSize = () => {
    setFontScale((prev) => Math.min(prev + SCALE_STEP, MAX_SCALE) as FontScale);
  };

  const decreaseFontSize = () => {
    setFontScale((prev) => Math.max(prev - SCALE_STEP, MIN_SCALE) as FontScale);
  };

  const resetFontSize = () => {
    setFontScale(1.0);
  };

  return (
    <FontSizeContext.Provider
      value={{ fontScale, increaseFontSize, decreaseFontSize, resetFontSize }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error("useFontSize must be used within a FontSizeProvider");
  }
  return context;
}
