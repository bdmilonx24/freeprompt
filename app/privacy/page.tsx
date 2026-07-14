import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ShieldCheck, Database, EyeOff, Lock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "Privacy Policy | FreePrompt Data Protection",
  description: "Learn how FreePrompt protects your privacy. We do not collect personal data, and all calculations happen locally in your browser.",
  path: "/privacy",
  keywords: ["privacy policy", "data protection", "browser-only tools"],
});

export default function PrivacyPage() {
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
            Back to Dashboard
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Privacy Framework</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Last Updated: January 2026
            </p>
          </div>
        </div>

        {/* Policy Details */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <EyeOff className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              1. Information We Collect
            </h2>
            <p>
              FreePrompt respects your privacy. We do **NOT** collect personal information. All tools work directly in your browser. Your uploaded files or inputs are **NOT** sent to our servers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              2. Google AdSense & Cookies
            </h2>
            <p>
              We use Google AdSense to show ads. Google may use cookies to serve ads based on your previous visits to our site or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              3. Third Party Services
            </h2>
            <p>
              We may use Google Analytics to understand how visitors use our site. This helps us improve our tools. No personal data is shared or stored outside of standard analytical metrics.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Lock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              4. Data Security
            </h2>
            <p>
              Since all calculations happen in your browser, your data never leaves your device. We cannot see your files, inputs, or specific usage patterns.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              5. Children’s Privacy
            </h2>
            <p>
              Our website is safe for all ages. We do not knowingly collect or request data from children under 13.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              6. Changes to Policy
            </h2>
            <p>
              We may update this policy periodically to reflect changes in our practices or services. Please check this page regularly for the latest information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Lock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              7. Contact
            </h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
              <br />
              <strong>Email:</strong> support@everytool.net
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
