import * as React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, Clock, User, Calendar, ArrowRight, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog";
import { constructMetadata } from "@/lib/seo";

import BlogClient from "./BlogClient";

export const metadata: Metadata = constructMetadata({
  title: "Blog & AI Insights | FreePrompt",
  description: "Explore the latest insights on prompt engineering, AI trends, and productivity optimization from the FreePrompt team.",
  path: "/blog",
  keywords: ["AI blog", "prompt engineering tips", "productivity insights"],
});

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="border-b border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900/20 py-12 sm:py-20 px-4 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-gradient-to-r from-indigo-500/5 via-violet-500/5 to-cyan-500/5 blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl mx-auto space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100/30 dark:border-indigo-900/30">
              <Sparkles className="h-3 w-3" />
              Insights & Engineering
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              FreePrompt <span className="text-indigo-600 dark:text-indigo-400">Blog</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Professional insights on artificial intelligence, prompt engineering, and building privacy-first productivity tools.
            </p>
          </div>
        </section>

        {/* Dynamic Blog Client */}
        <BlogClient posts={blogPosts} />
      </main>

      <Footer />
    </div>
  );
}
