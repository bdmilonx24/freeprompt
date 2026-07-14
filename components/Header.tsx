"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Heart, 
  Moon, 
  Sun, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  Calculator, 
  RefreshCw, 
  Code, 
  Search, 
  Share2 
} from "lucide-react";

export default function Header() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [megaMenuOpen, setMegaMenuOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Sync theme on mount
  React.useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const isDark = storedTheme === "dark" || (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (isDark) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const megaMenuData = [
    {
      title: "Calculators",
      id: "calculator",
      icon: <Calculator className="h-4 w-4 text-indigo-500" />,
      tools: [
        { name: "BMI Calculator", path: "/tools/calculator/bmi" },
        { name: "EMI Loan Calculator", path: "/tools/calculator/emi" },
        { name: "Age Calculator", path: "/tools/calculator/age" },
        { name: "Percentage Calc", path: "/tools/calculator/percentage" },
        { name: "Salary Calculator", path: "/tools/calculator/salary" },
      ],
    },
    {
      title: "Converters",
      id: "converter",
      icon: <RefreshCw className="h-4 w-4 text-emerald-500" />,
      tools: [
        { name: "PDF to JPG", path: "/tools/converter/pdf-to-jpg" },
        { name: "JPG to PDF", path: "/tools/converter/jpg-to-pdf" },
        { name: "Image Resizer", path: "/tools/converter/image-resizer" },
        { name: "Unit Converter", path: "/tools/converter/unit" },
        { name: "Currency Converter", path: "/tools/converter/currency" },
      ],
    },
    {
      title: "SEO & Writer",
      id: "seo-tools",
      icon: <Search className="h-4 w-4 text-amber-500" />,
      tools: [
        { name: "Meta Tag Generator", path: "/tools/seo-tools/meta-gen" },
        { name: "Word Counter", path: "/tools/seo-tools/word-counter" },
        { name: "Grammar Checker", path: "/tools/seo-tools/grammar" },
        { name: "Paragraph Rewriter", path: "/tools/seo-tools/rewriter" },
        { name: "Keyword Density", path: "/tools/seo-tools/keyword-density" },
      ],
    },
    {
      title: "Dev & Webmaster",
      id: "dev-tools",
      icon: <Code className="h-4 w-4 text-blue-500" />,
      tools: [
        { name: "JSON Formatter", path: "/tools/dev-tools/json-formatter" },
        { name: "HTML Minifier", path: "/tools/dev-tools/html-minifier" },
        { name: "CSS Minifier", path: "/tools/dev-tools/css-minifier" },
        { name: "Password Generator", path: "/tools/dev-tools/password-gen" },
        { name: "Color Picker", path: "/tools/dev-tools/color-picker" },
      ],
    },
    {
      title: "Social & Video",
      id: "social-tools",
      icon: <Share2 className="h-4 w-4 text-rose-500" />,
      tools: [
        { name: "YouTube Tags", path: "/tools/social-tools/yt-tags" },
        { name: "YouTube Titles", path: "/tools/social-tools/yt-titles" },
        { name: "Instagram Captions", path: "/tools/social-tools/ig-captions" },
        { name: "TikTok Hashtags", path: "/tools/social-tools/tiktok-hashtags" },
        { name: "Video Prompt", path: "/tools/ai-video/video-prompt" },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative h-9 w-9 overflow-hidden rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm group-hover:scale-105 transition-transform">
            <Image 
              src="/logo.jpg" 
              alt="FreePrompt Logo" 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
            Free<span className="text-indigo-600 dark:text-indigo-400">Prompt</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Home
          </Link>

          {/* Interactive Mega Menu Trigger */}
          <div className="relative">
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Category
              <ChevronDown className={`h-3 w-3 transform transition-transform ${megaMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Mega Menu Dropdown */}
            {megaMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMegaMenuOpen(false)} />
                <div className="absolute right-1/2 translate-x-1/2 top-8 z-20 w-[85vw] max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-5 gap-6">
                    {megaMenuData.map((category) => (
                      <div key={category.id} className="space-y-3">
                        <div className="flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-2">
                          {category.icon}
                          <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
                            {category.title}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {category.tools.map((tool) => (
                            <li key={tool.path}>
                              <Link
                                href={tool.path}
                                onClick={() => setMegaMenuOpen(false)}
                                className="block text-[11px] font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
                              >
                                {tool.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                      100% Free, Secure & Responsive Tools Portal
                    </span>
                    <Link
                      href="/"
                      onClick={() => setMegaMenuOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Browse Full Catalog
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          <Link
            href="/blog"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Dark / Light Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle Dark Mode"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 p-4 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-4">
            {megaMenuData.map((category) => (
              <div key={category.id} className="space-y-1.5">
                <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                  {category.title}
                </span>
                <ul className="space-y-1">
                  {category.tools.slice(0, 3).map((tool) => (
                    <li key={tool.path}>
                      <Link
                        href={tool.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-slate-700 dark:text-slate-300"
            >
              Browse All Utilities
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-slate-700 dark:text-slate-300"
            >
              About FreePrompt
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-slate-700 dark:text-slate-300"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

