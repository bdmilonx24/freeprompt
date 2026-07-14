import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Scale } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";

export const metadata: Metadata = constructMetadata({
  title: "DMCA Policy | FreePrompt Copyright Protection",
  description: "Our DMCA policy outlines the procedures for reporting copyright infringement on FreePrompt. We respect intellectual property rights.",
  path: "/dmca",
  keywords: ["DMCA", "copyright policy", "intellectual property"],
});

export default function DMCAPage() {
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
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Copyright Protection</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              DMCA Compliance
            </h1>
          </div>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Scale className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              Notice of Copyright Infringement
            </h2>
            <p>
              FreePrompt respects the intellectual property rights of others. In accordance with the Digital Millennium Copyright Act (DMCA), we will respond promptly to notices of alleged infringement that are reported to our designated copyright agent.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Reporting Infringement
            </h2>
            <p>
              If you believe that your work has been copied in a way that constitutes copyright infringement, please provide our copyright agent with the following information:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>A physical or electronic signature of the copyright owner or a person authorized to act on their behalf.</li>
              <li>Identification of the copyrighted work claimed to have been infringed.</li>
              <li>Identification of the material that is claimed to be infringing and information reasonably sufficient to permit us to locate the material.</li>
              <li>Your contact information, including your address, telephone number, and email address.</li>
              <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the copyright owner.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Contact Information
            </h2>
            <p>
              Please send DMCA notices to:
              <br />
              <strong>Email:</strong> legal@everytool.net
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
