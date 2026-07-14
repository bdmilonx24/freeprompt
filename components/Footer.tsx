"use client";

import Link from "next/link";
import { motion } from "motion/react";

const BUBBLES = [
  { id: 1, left: "4%", size: 32, delay: 0, duration: 4 },
  { id: 2, left: "14%", size: 48, delay: 1.5, duration: 5.5 },
  { id: 3, left: "24%", size: 28, delay: 0.5, duration: 3.5 },
  { id: 4, left: "34%", size: 36, delay: 2.2, duration: 4.8 },
  { id: 5, left: "44%", size: 52, delay: 1, duration: 6 },
  { id: 6, left: "54%", size: 30, delay: 3, duration: 4.2 },
  { id: 7, left: "64%", size: 42, delay: 0.8, duration: 5.2 },
  { id: 8, left: "74%", size: 24, delay: 2.5, duration: 3.8 },
  { id: 9, left: "84%", size: 50, delay: 1.8, duration: 5.8 },
  { id: 10, left: "94%", size: 34, delay: 0.2, duration: 4.5 },
  { id: 11, left: "19%", size: 40, delay: 3.5, duration: 5 },
  { id: 12, left: "59%", size: 32, delay: 2, duration: 4.6 },
  { id: 13, left: "79%", size: 38, delay: 1.2, duration: 5.1 },
  { id: 14, left: "89%", size: 26, delay: 2.8, duration: 4.0 },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-500 py-12 px-4 mt-24 dark:border-slate-800 dark:bg-slate-950 transition-colors relative overflow-visible">
      {/* Evaporating Gooey Lava Lamp Animation Header */}
      <div 
        className="absolute -top-[59px] left-0 right-0 h-[60px] pointer-events-none overflow-hidden"
        style={{ filter: "url(#gooey-footer)" }}
      >
        {/* Solid connection base bar */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-indigo-600 dark:bg-indigo-500/90" />
        
        {/* Evaporating ascending bubbles */}
        {BUBBLES.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute bottom-1 bg-indigo-600 dark:bg-indigo-500/90 rounded-full"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
            }}
            animate={{
              y: [0, -55],
              scale: [1, 1.1, 0.35, 0],
              opacity: [0.95, 0.95, 0.3, 0],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* SVG filter definition required for the gooey lava lamp effect */}
      <svg className="absolute w-0 h-0 pointer-events-none" xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="gooey-footer">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix 
              in="blur" 
              mode="matrix" 
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" 
              result="goo" 
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs border-b border-slate-100 dark:border-slate-900 pb-8">
        
        {/* Brand Column */}
        <div className="space-y-3">
          <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
            Free<span className="text-indigo-600 dark:text-indigo-400">Prompt</span>
          </p>
          <p className="leading-relaxed text-slate-400">
            A comprehensive, high-performance toolkit consisting of professional AI prompts, calculators, and developers utilities built with absolute data privacy.
          </p>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-3">
          <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">
            Utilities Catalog
          </p>
          <ul className="grid grid-cols-2 gap-2 font-bold text-slate-600 dark:text-slate-400">
            <li><Link href="/tools/calculator/bmi" className="hover:text-indigo-600 transition-colors">BMI Health</Link></li>
            <li><Link href="/tools/calculator/emi" className="hover:text-indigo-600 transition-colors">EMI Loan Calc</Link></li>
            <li><Link href="/tools/dev-tools/json-formatter" className="hover:text-indigo-600 transition-colors">JSON Formatter</Link></li>
            <li><Link href="/tools/converter/unit" className="hover:text-indigo-600 transition-colors">Unit Converter</Link></li>
            <li><Link href="/tools/seo-tools/word-counter" className="hover:text-indigo-600 transition-colors">Word Counter</Link></li>
            <li><Link href="/" className="hover:text-indigo-600 transition-colors">Full Catalog</Link></li>
          </ul>
        </div>

        {/* Policy & Legal Column */}
        <div className="space-y-3">
          <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase tracking-widest">
            Corporate & Legal
          </p>
          <ul className="space-y-2 font-bold text-slate-600 dark:text-slate-400">
            <li><Link href="/about" className="hover:text-indigo-600 transition-colors">About Us — Creator Story</Link></li>
            <li><Link href="/blog" className="hover:text-indigo-600 transition-colors">Blog & AI Insights</Link></li>
            <li><Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact Us — Support Hub</Link></li>
            <li><Link href="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy — Local Execution</Link></li>
            <li><Link href="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
            <li><Link href="/dmca" className="hover:text-indigo-600 transition-colors">DMCA Compliance</Link></li>
            <li><Link href="/disclaimer" className="hover:text-indigo-600 transition-colors">Medical & Legal Disclaimer</Link></li>
          </ul>
        </div>

      </div>

      {/* Underbar Copyright */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-semibold text-slate-400 dark:text-slate-500 pt-8">
        <p>© {new Date().getFullYear()} FreePrompt. Designed for high performance, zero-latency, and responsive layouts.</p>
        <span className="bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-lg dark:bg-slate-900 dark:border-slate-800 text-[9px] font-mono">
          V2.0.0 • 2026 Edition
        </span>
      </div>
    </footer>
  );
}

