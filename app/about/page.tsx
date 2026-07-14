import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Heart, Award, ShieldCheck, Sparkles, Flame } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "About FreePrompt | The Vision & Principles",
  description: "Discover the story and principles behind FreePrompt. We are dedicated to providing free, secure, and fast productivity tools for everyone.",
  path: "/about",
  keywords: ["about everytool", "free tool mission", "privacy first tools"],
});

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full space-y-12">
        {/* Navigation & Breadcrumb */}
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors animate-fade-in"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Utility Dashboard
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Our Journey</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              About FreePrompt
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Discover the story, principles, and software development philosophies that drive our serverless productivity hub.
            </p>
          </div>
        </div>

        {/* Story Content Block */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Flame className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              The Spark: Why We Built This
            </h2>
            <p>
              It started with a simple frustration. Last year, while helping a family member check their routine health parameters, we went online looking for a straightforward, lightweight Body Mass Index (BMI) calculator. What we found instead was highly discouraging.
            </p>
            <p>
              Almost every single {"\"free\""} tool on Google{"'s"} front page was bloated with intrusive advertisements, demanded user email sign-ups before displaying outcomes, or locked basic mathematical answers behind forced premium membership paywalls. It felt completely backward. Checking a simple public formula shouldn{"'s"} require credit cards, marketing tracking, or data harvesting.
            </p>
            <p>
              So, we sat down and built **FreePrompt** (everytool.pro.bd). Our vision was simple: package 80 of the world{"'s"} most sought-after calculation, file conversion, code formatting, and content-writing formulas into a single, cohesive, client-side interface that is **100% free**, operates in **milliseconds**, and is accessible to anyone globally without registrations.
            </p>
          </section>

          {/* Three Pillars */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="h-8 w-8 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h3 className="text-xs font-black text-slate-950 dark:text-white uppercase tracking-wider">Absolute Privacy</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">No tracking databases or backend storage. All operations happen in-memory inside your device{"'s"} web sandbox.</p>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="h-8 w-8 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <h3 className="text-xs font-black text-slate-950 dark:text-white uppercase tracking-wider">Instant Latency</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">No network round-trips to bulky servers. Results compute immediately as you slide ranges or change settings.</p>
            </div>

            <div className="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="h-8 w-8 bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 rounded-lg flex items-center justify-center">
                <Award className="h-4 w-4" />
              </div>
              <h3 className="text-xs font-black text-slate-950 dark:text-white uppercase tracking-wider">No Hidden Limits</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed">We enforce no daily caps, subscription paywalls, or forced account verification prompts. Use freely, always.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Fully Localized & Optimized
            </h2>
            <p>
              Whether you are an SSC/HSC candidate checking GPA grades in Bangladesh, an accountant computing monthly tax-deductions in BDT, a programmer formatting complex JSON trees, or a creator drafting video prompts, we designed FreePrompt to operate perfectly on lightweight mobile cellular networks and slow internet channels.
            </p>
            <p className="border-l-4 border-indigo-600 dark:border-indigo-400 pl-4 py-1 italic text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              {"\"Technology should serve as a transparent utility. By eliminating subscriptions, tracking pixels, and sign-ups, we restore simplicity and user agency to daily web tasks.\""}
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
