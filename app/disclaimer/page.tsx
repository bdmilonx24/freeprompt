"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Info, HelpCircle, ShieldAlert, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DisclaimerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full space-y-12">
        {/* Navigation & Breadcrumb */}
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Utility Dashboard
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Legal Disclosures</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Medical & Legal Disclaimer
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Please review this essential notice regarding mathematical approximations, metabolic health assessments, and financial calculations.
            </p>
          </div>
        </div>

        {/* Disclaimer content */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              1. Not Medical Advice
            </h2>
            <p>
              The Body Mass Index (BMI) calculations and charts rendered by **FreePrompt** are based strictly on standardized mathematical expressions adopted by global institutions like the World Health Organization (WHO). However, they represent simple averages.
            </p>
            <p>
              BMI is **not** a direct measurement of body fat percentage or clinical health. It does not distinguish muscle volume, skeletal density, gender variations, or fluid distributions. Consequently, any results, interpretations, or tips yielded by this applet are strictly educational. They do **not** substitute for professional medical diagnoses, physician advisory logs, or nutritional plans developed by registered dieticians.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Info className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              2. Financial & Accounting Estimates
            </h2>
            <p>
              Our EMI (Equated Monthly Installment), Salary tax calculators, and currency exchange indicators utilize standard compounding interest and conversion factors. However, financial markets and institutional loan rules differ across territories and banks.
            </p>
            <p>
              We provide these financial tools strictly as estimators to assist in drafting personal budgets. They are not guaranteed quotes or professional auditing parameters. Always consult with certified bank officials or corporate accountants before executing major loan, savings, or investment agreements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              3. Webmaster & Developer Tool Liability
            </h2>
            <p>
              All code compressors, minifiers, base64 translators, and hash tools are run using local memory. While we strive to maintain pristine algorithmic accuracy, we provide these tools {"\"as is\""} with zero warranty. FreePrompt is not liable for data loss, code breaks, formatting errors, or server downtimes that occur while deploying minified code structures.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Heart className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              4. Complete User Agency
            </h2>
            <p>
              By accessing and using any of the 80 calculators and converters on FreePrompt, you acknowledge and agree that your usage is entirely voluntary, and you assume absolute responsibility for how you choose to implement the resulting parameters.
            </p>
          </section>

          <div className="p-5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-xs space-y-1">
            <span className="text-[10px] font-black uppercase text-indigo-600 dark:text-indigo-400 block">Publication Authority:</span>
            <p className="font-mono text-slate-500">Authorized for public publication on everytool.pro.bd — 2026 Edition</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
