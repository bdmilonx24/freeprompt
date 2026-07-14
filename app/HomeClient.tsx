"use client";

import * as React from "react";
import Link from "next/link";
import { 
  Heart, 
  ArrowRight,
  Search,
  CheckCircle,
  Sparkles,
  Calculator,
  RefreshCw,
  Image as ImageIcon,
  FileText,
  Code,
  Settings,
  Video,
  Share2,
  Terminal,
  Sliders,
  Zap,
  ShieldCheck,
  Layers,
  ChevronLeft,
  Activity,
  Landmark,
  Calendar,
  Percent,
  Tag,
  Coins,
  GraduationCap,
  Briefcase,
  CalendarDays,
  Binary,
  TrendingUp,
  Flame,
  FileImage,
  FileCode,
  Crop,
  Scale,
  Banknote,
  Thermometer,
  Globe,
  Type,
  CaseSensitive,
  Volume2,
  Hash,
  FileEdit,
  Scissors,
  Maximize2,
  Palette,
  Users,
  Smile,
  RotateCcw,
  UserCheck,
  Award,
  Eraser,
  Minimize2,
  Grid,
  Info,
  FileSpreadsheet,
  AlignLeft,
  BarChart3,
  ShieldAlert,
  CheckSquare,
  Edit3,
  Trophy,
  Network,
  Braces,
  Laptop,
  Paintbrush,
  Key,
  Pipette,
  Shield,
  Fingerprint,
  Link2,
  SearchCode,
  Bot,
  Lock,
  Watch,
  QrCode,
  HelpCircle,
  Receipt,
  BookOpen,
  Timer,
  Hourglass,
  AreaChart,
  DollarSign,
  UserMinus,
  Droplet,
  Clock,
  Film,
  Play,
  Aperture,
  PlayCircle,
  Repeat,
  ArrowRightLeft,
  Clapperboard,
  GitMerge,
  LayoutTemplate,
  Compass,
  Split,
  Youtube,
  Heading,
  Instagram,
  Facebook,
  Music,
  User,
  LineChart,
  MessageSquare,
  UserPlus,
  CalendarRange,
  Workflow,
  MessageCircle
} from "lucide-react";
import { motion } from "motion/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toolsRegistry, categories } from "@/lib/registry";

// Icon mapper for categories
const iconMap: Record<string, React.ComponentType<any>> = {
  "calculator": Calculator,
  "converter": RefreshCw,
  "ai-image": ImageIcon,
  "seo-tools": Search,
  "dev-tools": Code,
  "utility-tools": Sliders,
  "ai-video": Video,
  "social-tools": Share2
};

// Distinct color styling for each category with colorful shadows
const categoryStyles: Record<string, {
  accent: string;
  badgeBg: string;
  iconBg: string;
  text: string;
  hoverBorder: string;
  shadowColor: string;
  glowClass: string;
}> = {
  calculator: {
    accent: "rose-600 dark:text-rose-400",
    badgeBg: "bg-rose-50/65 dark:bg-rose-950/35 border-rose-100/30 text-rose-700 dark:text-rose-400",
    iconBg: "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-100/30 shadow-xs",
    text: "text-rose-600 dark:text-rose-400",
    hoverBorder: "hover:border-rose-500 dark:hover:border-rose-400",
    shadowColor: "rgba(244, 63, 94, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(244,63,94,0.18)]"
  },
  converter: {
    accent: "amber-600 dark:text-amber-400",
    badgeBg: "bg-amber-50/65 dark:bg-amber-950/35 border-amber-100/30 text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-100/30 shadow-xs",
    text: "text-amber-600 dark:text-amber-400",
    hoverBorder: "hover:border-amber-500 dark:hover:border-amber-400",
    shadowColor: "rgba(245, 158, 11, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(245,158,11,0.18)]"
  },
  "ai-image": {
    accent: "emerald-600 dark:text-emerald-400",
    badgeBg: "bg-emerald-50/65 dark:bg-emerald-950/35 border-emerald-100/30 text-emerald-700 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100/30 shadow-xs",
    text: "text-emerald-600 dark:text-emerald-400",
    hoverBorder: "hover:border-emerald-500 dark:hover:border-emerald-400",
    shadowColor: "rgba(16, 185, 129, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(16,185,129,0.18)]"
  },
  "seo-tools": {
    accent: "sky-600 dark:text-sky-400",
    badgeBg: "bg-sky-50/65 dark:bg-sky-950/35 border-sky-100/30 text-sky-700 dark:text-sky-400",
    iconBg: "bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-sky-100/30 shadow-xs",
    text: "text-sky-600 dark:text-sky-400",
    hoverBorder: "hover:border-sky-500 dark:hover:border-sky-400",
    shadowColor: "rgba(14, 165, 233, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(14,165,233,0.18)]"
  },
  "dev-tools": {
    accent: "blue-600 dark:text-blue-400",
    badgeBg: "bg-blue-50/65 dark:bg-blue-950/35 border-blue-100/30 text-blue-700 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100/30 shadow-xs",
    text: "text-blue-600 dark:text-blue-400",
    hoverBorder: "hover:border-blue-500 dark:hover:border-blue-400",
    shadowColor: "rgba(59, 130, 246, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(59,130,246,0.18)]"
  },
  "utility-tools": {
    accent: "purple-600 dark:text-purple-400",
    badgeBg: "bg-purple-50/65 dark:bg-purple-950/35 border-purple-100/30 text-purple-700 dark:text-purple-400",
    iconBg: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border-purple-100/30 shadow-xs",
    text: "text-purple-600 dark:text-purple-400",
    hoverBorder: "hover:border-purple-500 dark:hover:border-purple-400",
    shadowColor: "rgba(168, 85, 247, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(168,85,247,0.18)]"
  },
  "ai-video": {
    accent: "fuchsia-600 dark:text-fuchsia-400",
    badgeBg: "bg-fuchsia-50/65 dark:bg-fuchsia-950/35 border-fuchsia-100/30 text-fuchsia-700 dark:text-fuchsia-400",
    iconBg: "bg-fuchsia-50 dark:bg-fuchsia-950/40 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-100/30 shadow-xs",
    text: "text-fuchsia-600 dark:text-fuchsia-400",
    hoverBorder: "hover:border-fuchsia-500 dark:hover:border-fuchsia-400",
    shadowColor: "rgba(217, 70, 239, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(217,70,239,0.18)]"
  },
  "social-tools": {
    accent: "indigo-600 dark:text-indigo-400",
    badgeBg: "bg-indigo-50/65 dark:bg-indigo-950/35 border-indigo-100/30 text-indigo-700 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border-indigo-100/30 shadow-xs",
    text: "text-indigo-600 dark:text-indigo-400",
    hoverBorder: "hover:border-indigo-500 dark:hover:border-indigo-400",
    shadowColor: "rgba(99, 102, 241, 0.15)",
    glowClass: "group-hover:shadow-[0_12px_30px_rgba(99,102,241,0.18)]"
  }
};

// Comprehensive unique icon map for all 96 tools
const toolIconMap: Record<string, React.ComponentType<any>> = {
  // Calculators
  "bmi": Activity,
  "emi": Landmark,
  "age": Calendar,
  "percentage": Percent,
  "discount": Tag,
  "tip": Coins,
  "grade": GraduationCap,
  "salary": Briefcase,
  "date": CalendarDays,
  "scientific": Binary,
  "compound-interest": TrendingUp,
  "bmr": Flame,

  // Converters
  "pdf-to-jpg": FileImage,
  "jpg-to-pdf": FileCode,
  "image-resizer": Crop,
  "unit": Scale,
  "currency": Banknote,
  "temperature": Thermometer,
  "timezone": Globe,
  "number-to-words": Type,
  "roman-to-number": CaseSensitive,
  "text-to-speech": Volume2,
  "hex-to-decimal": Hash,
  "markdown-to-html": FileEdit,

  // AI Images
  "bg-remover": Scissors,
  "image-upscaler": Maximize2,
  "image-gen": Palette,
  "face-swap": Users,
  "cartoon-yourself": Smile,
  "restore-photo": RotateCcw,
  "avatar-gen": UserCheck,
  "logo-gen": Award,
  "watermark-remover": Eraser,
  "image-compressor": Minimize2,
  "aspect-ratio": Grid,
  "image-metadata": Info,

  // SEO & Writers
  "meta-gen": FileSpreadsheet,
  "word-counter": AlignLeft,
  "keyword-density": BarChart3,
  "plagiarism": ShieldAlert,
  "grammar": CheckSquare,
  "case-converter": Edit3,
  "rewriter": RefreshCw,
  "hashtag-gen": Hash,
  "backlink": Link2,
  "domain-authority": Trophy,
  "sitemap-gen": Network,
  "headline-analyzer": Sparkles,

  // Dev Tools
  "json-formatter": Braces,
  "html-minifier": Code,
  "css-minifier": Paintbrush,
  "base64": Key,
  "color-picker": Pipette,
  "password-gen": Shield,
  "md5": Fingerprint,
  "url-encode-decode": Link2,
  "whois": SearchCode,
  "robots-txt": Bot,
  "jwt-decoder": Lock,
  "cron-editor": Watch,

  // Utility Tools
  "qr-generator": QrCode,
  "random-picker": HelpCircle,
  "tip-calculator-split": Receipt,
  "grade-bd": BookOpen,
  "stopwatch": Timer,
  "countdown": Hourglass,
  "bmi-chart": AreaChart,
  "dollar-to-taka": DollarSign,
  "age-gap": UserMinus,
  "love-calc": Heart,
  "water-intake": Droplet,
  "work-hours": Clock,

  // AI Video
  "video-prompt": Film,
  "kling-prompt": Zap,
  "runway-prompt": Aperture,
  "pika-prompt": PlayCircle,
  "video-to-gif": Repeat,
  "gif-to-video": ArrowRightLeft,
  "video-cutter": Clapperboard,
  "video-merger": GitMerge,
  "thumbnail-gen": LayoutTemplate,
  "subtitle-gen": FileText,
  "midjourney-v6": Compass,
  "video-duration": Split,

  // Social Tools
  "yt-tags": Youtube,
  "yt-titles": Heading,
  "ig-captions": Instagram,
  "fb-posts": Facebook,
  "tiktok-hashtags": Music,
  "ig-bios": User,
  "hashtag-analyzer": LineChart,
  "ai-comments": MessageSquare,
  "username-gen": UserPlus,
  "best-post-time": CalendarRange,
  "linkedin-hooks": Workflow,
  "thread-maker": MessageCircle
};

export default function HomeClient() {
  const [searchQuery, setSearchQuery] = React.useState("");

  // Dynamic search and filter processing
  const filteredTools = React.useMemo(() => {
    const searchLower = searchQuery.toLowerCase();
    return toolsRegistry.filter(tool => {
      return (
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower) ||
        tool.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    });
  }, [searchQuery]);

  // Group filtered tools by category
  const groupedTools = React.useMemo(() => {
    const groups: Record<string, typeof toolsRegistry> = {};
    categories.forEach(cat => {
      groups[cat.id] = [];
    });
    
    filteredTools.forEach(tool => {
      if (groups[tool.category]) {
        groups[tool.category].push(tool);
      }
    });
    return groups;
  }, [filteredTools]);

  // Keyboard shortcut to focus search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('homepage-search')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Categories that have matching tools
  const visibleCategories = categories.filter(cat => {
    return groupedTools[cat.id]?.length > 0;
  });

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow">
        
        {/* Modern Display Hero Section */}
        <section className="border-b border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900/20 py-8 sm:py-14 px-4 text-center transition-colors relative overflow-hidden">
          {/* Subtle colorful backing gradient light source */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-44 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 blur-3xl pointer-events-none" />
          
          <div className="max-w-4xl mx-auto space-y-4.5 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/30 dark:border-indigo-900/30 animate-pulse">
              <Sparkles className="h-3 w-3" />
              100% Free • No Signups • Client-Side Execution
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
              Free<span className="text-indigo-600 dark:text-indigo-400">Prompt</span>
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
              Explore professional AI prompts, calculators, and developers utilities. Operating entirely inside your browser for total privacy.
            </p>

            {/* Nice Details Grid */}
            <div className="flex flex-wrap justify-center items-center gap-2 pt-1 text-[10px] font-extrabold">
              <span className="flex items-center gap-1 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-lg border border-emerald-100/30 dark:border-emerald-900/20 shadow-2xs">
                <Zap className="h-3 w-3 text-emerald-500" />
                No Server Lag (0ms)
              </span>
              <span className="flex items-center gap-1 bg-rose-50/60 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-lg border border-rose-100/30 dark:border-rose-900/20 shadow-2xs">
                <ShieldCheck className="h-3 w-3 text-rose-500" />
                100% Secure & Private
              </span>
              <span className="flex items-center gap-1 bg-indigo-50/60 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-lg border border-indigo-100/30 dark:border-indigo-900/20 shadow-2xs">
                <Layers className="h-3 w-3 text-indigo-500" />
                Prompt & Tool Catalog
              </span>
            </div>

            {/* Real-time Search Box with Gradient Border, Backdrop-blur, and Large sizing */}
            <div className="pt-6 flex flex-col justify-center max-w-2xl mx-auto relative w-full px-2">
              <motion.div 
                className="relative rounded-3xl p-[1.5px] bg-gradient-to-r from-indigo-500/25 via-purple-500/25 to-pink-500/25 hover:from-indigo-500/40 hover:via-purple-500/40 hover:to-pink-500/40 focus-within:from-indigo-500 focus-within:via-purple-500 focus-within:to-pink-500 transition-all duration-300"
                style={{
                  boxShadow: "0 16px 40px -10px rgba(99, 102, 241, 0.12)"
                }}
                whileHover={{ scale: 1.002 }}
              >
                <div className="relative bg-white/75 dark:bg-slate-900/80 backdrop-blur-md rounded-[22px] overflow-hidden flex items-center px-5 py-4 sm:px-6 sm:py-5">
                  <div className="text-indigo-500 dark:text-indigo-400 mr-4 shrink-0">
                    <Search className="h-6 w-6 stroke-[2.5]" />
                  </div>
                  <input
                    id="homepage-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search AI prompts & tools instantly (e.g. BMI, Logo, JSON, SEO...)"
                    className="w-full bg-transparent text-slate-950 dark:text-white font-extrabold text-sm sm:text-base focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 tracking-wide"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 text-xs font-extrabold px-3 py-1.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/90 dark:hover:bg-slate-700/90 border border-slate-200/50 dark:border-slate-700/50 transition-all duration-200 shrink-0 cursor-pointer ml-3 shadow-xs"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </motion.div>
              
              {/* Quick Access Featured Tools */}
              <div className="flex flex-wrap justify-center gap-2 pt-5">
                {[
                  { id: 'bmi', name: 'BMI Calculator', cat: 'calculator' },
                  { id: 'json-formatter', name: 'JSON Formatter', cat: 'dev-tools' },
                  { id: 'word-counter', name: 'Word Counter', cat: 'seo-tools' },
                  { id: 'unit', name: 'Unit Converter', cat: 'converter' }
                ].map((tool) => (
                  <Link
                    key={tool.id}
                    href={`/tools/${tool.cat}/${tool.id}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all shadow-sm"
                  >
                    <Zap className="h-3 w-3" />
                    {tool.name}
                  </Link>
                ))}
              </div>

              {/* Dynamic Real-Time Stats Badge below search bar */}
              <div className="flex justify-between items-center px-5 pt-3.5 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                <span>Real-Time Finder</span>
                {searchQuery ? (
                  <span className="text-indigo-600 dark:text-indigo-400 animate-pulse font-extrabold normal-case text-[10px]">
                    Found {filteredTools.length} matching {filteredTools.length === 1 ? 'tool' : 'tools'}
                  </span>
                ) : (
                  <span>Type to filter catalog instantly</span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Category & Tools Catalog */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
          
          {/* Tools step by step grouped by categories */}
          <div className="space-y-16">
            {visibleCategories.map((cat, index) => {
              const CategoryIcon = iconMap[cat.id] || Sliders;
              const catTools = groupedTools[cat.id] || [];
              const catStyle = categoryStyles[cat.id] || categoryStyles.calculator;

              return (
                <motion.div 
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="space-y-6"
                >
                  {/* Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-2">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100/10 ${catStyle.iconBg}`}>
                        <CategoryIcon className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                          {cat.name}
                          <span className={`text-[10px] font-bold border px-2.5 py-0.5 rounded-full lowercase ${catStyle.badgeBg}`}>
                            {catTools.length} {catTools.length === 1 ? 'tool' : 'tools'}
                          </span>
                        </h2>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Grid display under Category */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {catTools.map((tool) => {
                      const ToolIcon = toolIconMap[tool.id] || Sliders;
                      return (
                        <Link 
                          href={`/tools/${tool.category}/${tool.id}`}
                          key={tool.id} 
                          className={`group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800/80 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${catStyle.hoverBorder} ${catStyle.glowClass} focus:outline-none focus:ring-2 focus:ring-indigo-500/30 active:translate-y-0 active:shadow-xs cursor-pointer text-left`}
                          style={{
                            boxShadow: `0 4px 10px -2px rgba(0,0,0,0.03), 0 2px 6px -1px rgba(0,0,0,0.02)`
                          }}
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className={`flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-100/10 ${catStyle.iconBg}`}>
                                <ToolIcon className="h-4.5 w-4.5" />
                              </div>
                              <span className={`text-[9px] font-black uppercase tracking-wider border px-2.5 py-0.5 rounded-full ${catStyle.badgeBg}`}>
                                {tool.badge}
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <h3 className={`text-sm font-black text-slate-900 dark:text-white group-hover:text-${cat.id === "calculator" ? "rose" : cat.id === "converter" ? "amber" : cat.id === "ai-image" ? "emerald" : cat.id === "seo-tools" ? "sky" : cat.id === "dev-tools" ? "blue" : cat.id === "utility-tools" ? "purple" : cat.id === "ai-video" ? "fuchsia" : "indigo"}-600 dark:group-hover:text-${cat.id === "calculator" ? "rose" : cat.id === "converter" ? "amber" : cat.id === "ai-image" ? "emerald" : cat.id === "seo-tools" ? "sky" : cat.id === "dev-tools" ? "blue" : cat.id === "utility-tools" ? "purple" : cat.id === "ai-video" ? "fuchsia" : "indigo"}-400 transition-colors`}>
                                {tool.name}
                              </h3>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed min-h-[44px]">
                                {tool.description}
                              </p>
                            </div>
                          </div>

                          <div className="pt-3.5 mt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                              /{tool.category}
                            </span>
                            <div className={`inline-flex items-center gap-1.5 text-xs font-black transition-colors group-hover:underline text-slate-700 dark:text-slate-300`}>
                              Launch
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}

            {/* Empty filter results state */}
            {visibleCategories.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 max-w-md mx-auto bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-3xl border border-slate-200 dark:border-slate-800/80 p-8 shadow-xl relative overflow-hidden"
              >
                {/* Visual decoration circles behind */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />

                {/* Spectacular Custom SVG Illustration */}
                <div className="flex justify-center mb-6">
                  <svg className="w-48 h-48 text-slate-300 dark:text-slate-700" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Background Soft Glow Circular Grid */}
                    <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
                    <circle cx="100" cy="100" r="55" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-40" />
                    
                    <defs>
                      <linearGradient id="searchGlow" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                        <stop offset="50%" stopColor="#a855f7" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="glassHandle" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                      <linearGradient id="sparkGradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f43f5e" />
                        <stop offset="100%" stopColor="#fb923c" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Beam */}
                    <path d="M 100 100 L 140 140" stroke="url(#searchGlow)" strokeWidth="24" strokeLinecap="round" className="opacity-40" />

                    {/* Floating dashed circular orbits */}
                    <path d="M 60 70 A 15 15 0 0 1 90 70" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-50" />
                    <path d="M 110 130 A 20 20 0 0 1 150 130" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-50" />

                    {/* Little decorative star sparkles */}
                    <path d="M 45 60 L 48 65 L 53 66 L 48 67 L 45 72 L 42 67 L 37 66 L 42 65 Z" fill="url(#sparkGradient)" className="animate-pulse" />
                    <path d="M 145 55 L 147 58 L 151 59 L 147 60 L 145 63 L 143 60 L 139 59 L 143 58 Z" fill="#a855f7" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <path d="M 130 115 L 131 117 L 134 118 L 131 119 L 130 121 L 129 119 L 126 118 L 129 117 Z" fill="#06b6d4" className="animate-pulse" style={{ animationDelay: '1s' }} />

                    {/* The Empty Document Outline */}
                    <rect x="65" y="55" width="70" height="90" rx="12" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-40" />
                    <line x1="80" y1="75" x2="120" y2="75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-30" />
                    <line x1="80" y1="90" x2="110" y2="90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-30" />
                    <line x1="80" y1="105" x2="100" y2="105" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-30" />

                    {/* Outer Magnifying Glass Shadow */}
                    <circle cx="115" cy="110" r="28" fill="rgba(99, 102, 241, 0.08)" />

                    {/* Dynamic Magnifying Glass */}
                    <circle cx="115" cy="110" r="25" stroke="url(#glassHandle)" strokeWidth="3" fill="none" />
                    <path d="M 98 100 A 20 20 0 0 1 125 100" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" className="opacity-65" />
                    
                    <rect x="131" y="126" width="7" height="24" rx="3.5" transform="rotate(-45 131 126)" fill="url(#glassHandle)" />
                    <circle cx="143" cy="138" r="3" fill="#ffffff" className="opacity-85" />
                  </svg>
                </div>

                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">No matching tools found</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  We couldn&apos;t identify any utilities matching <span className="font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30 px-2 py-0.5 rounded-md">{"\""}{searchQuery}{"\""}</span>. Try adjusting your spelling or searching for standard tags like BMI, EMI, CSS, or JPG.
                </p>
                
                {/* Reset suggestions buttons */}
                <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-[10px] font-black uppercase tracking-wider bg-indigo-50/80 hover:bg-indigo-100/90 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100/40 dark:border-indigo-900/40 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs"
                  >
                    Reset Query
                  </button>
                  <button
                    onClick={() => setSearchQuery("calculator")}
                    className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                  >
                    {"Try \"Calculator\""}
                  </button>
                  <button
                    onClick={() => setSearchQuery("json")}
                    className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 hover:bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/50 dark:border-slate-800 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                  >
                    {"Try \"JSON\""}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

        </section>

        {/* Dynamic SEO Informative Section: Humanized Description for the homepage */}
        <section className="bg-white dark:bg-slate-900/40 border-t border-b border-slate-200 dark:border-slate-800 py-16 px-4 transition-colors">
          <div className="max-w-4xl mx-auto space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-left">
            
            <div className="space-y-2">
              <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">Complete Catalog Overview</span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Why FreePrompt is the Ultimate Free Utility Suite
              </h3>
              <p className="pt-2">
                In today&apos;s digital environment, finding simple tools has become surprisingly complex. Most {"\"online converters\""} or {"\"financial calculators\""} subject visitors to forced subscription popups, dynamic paywalls, or privacy-invasive registration requests. **FreePrompt** was created to challenge this standard.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                  ⚡ Client-Side Speed and Latency
                </h4>
                <p className="text-[12px] text-slate-500 leading-relaxed">
                  Every calculation is computed in milliseconds using optimized client-side JS routines. There are no server round-trips, ensuring instant responses even on weak mobile connections.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                  🔒 Absolute Privacy Sovereignty
                </h4>
                <p className="text-[12px] text-slate-500 leading-relaxed">
                  Your private variables—such as loan principal values, weight and height logs, or proprietary programming codes—never leave your local device. We gather zero user telemetry.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                Perfect for Students, Developers, and Creators
              </h4>
              <p className="text-[12px] text-slate-500 leading-relaxed">
                Whether you are a creator generating high-click video prompts, a developer validating intricate JSON structures, an online marketer looking for the perfect logo prompt, or a wellness enthusiast calculating routine BMI scores, our specialized library offers clean, beautiful layouts optimized for desktop and mobile alike.
              </p>
            </div>
          </div>
        </section>

        {/* Structural Value Icons bar */}
        <section className="bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-10 px-4 transition-colors">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-3.5 text-left">
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 text-indigo-600 dark:text-indigo-400">
                <CheckCircle className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">No Subscriptions</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Absolutely no daily limitations or forced email signups. Use freely and unconditionally.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-left">
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 text-indigo-600 dark:text-indigo-400">
                <CheckCircle className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Browser Sandbox Security</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">No databases means no security breaches. Your input variables remain safe inside your browser memory.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-left">
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shrink-0 text-indigo-600 dark:text-indigo-400">
                <CheckCircle className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Fully Fluid Responsive Layouts</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Optimized perfectly for standard smartphones, touch tablets, or high-definition screens.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
