import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Grid, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories } from "@/lib/registry";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Tool Categories | Browse 80+ Specialized Tools",
  description: "Explore our comprehensive library of AI tools, calculators, and converters organized by category. Find exactly what you need in seconds.",
  path: "/categories",
  keywords: ["tool categories", "AI tool directory", "calculator categories"],
});

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-6xl mx-auto w-full space-y-12">
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Navigation Hub</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Tool Categories
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Browse our complete library of 80+ tools organized by specific domain.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/categories/${cat.id}`}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 group hover:border-indigo-500 hover:-translate-y-1 transition-all"
            >
              <div className="h-10 w-10 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center">
                <Grid className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <div className="pt-2 flex items-center gap-1 text-[10px] font-black text-indigo-600 uppercase tracking-widest">
                Explore Category <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
