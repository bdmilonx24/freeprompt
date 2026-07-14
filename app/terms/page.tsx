import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Shield } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Terms of Service | FreePrompt Usage Guidelines",
  description: "Read the terms of service for FreePrompt. By using our platform, you agree to comply with our usage guidelines and principles.",
  path: "/terms",
  keywords: ["terms of service", "usage guidelines", "legal"],
});

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full space-y-12">
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Legal Framework</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Terms of Service
            </h1>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Shield className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              1. Agreement to Terms
            </h2>
            <p>
              By accessing or using FreePrompt, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              2. Use of Services
            </h2>
            <p>
              FreePrompt provides a suite of online tools and utilities for personal and professional use. You agree to use these services only for lawful purposes and in accordance with these Terms.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              3. Disclaimer of Warranties
            </h2>
            <p>
              Our services are provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any kind, either express or implied. FreePrompt does not guarantee that the results obtained from our tools will be accurate or reliable.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              4. Limitation of Liability
            </h2>
            <p>
              In no event shall FreePrompt be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in any way connected with the use of our services.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              5. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. Your continued use of FreePrompt after any such changes constitutes your acceptance of the new Terms.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
