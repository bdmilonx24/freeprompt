"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactClient() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSending(true);
    // Simulate lightweight contact email sending
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 800);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-4xl mx-auto w-full space-y-10">
        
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
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Get In Touch</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Contact Us
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Have questions, feedback, or ideas for a new custom calculator tool? Drop us a note below and our development team will review it.
            </p>
          </div>
        </div>

        {/* Form Layout Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Info */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h2 className="text-sm font-black text-slate-950 dark:text-white uppercase tracking-wider">
                Support Details
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We are fully committed to continuous improvement. If you discover any mathematical errors, broken calculations, or responsive layout issues, let us know!
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/35 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400">Direct Email</span>
                    <p className="text-xs font-bold font-mono">support@everytool.pro.bd</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/35 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400">Response Speed</span>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-indigo-900/10 border border-indigo-200/40 rounded-3xl text-left space-y-2">
              <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                No Sales pitches
              </span>
              <h3 className="text-xs font-black text-indigo-950 dark:text-indigo-200">100% Free Philosophy</h3>
              <p className="text-[11px] text-indigo-800/80 dark:text-indigo-300/80 leading-relaxed">
                We will never sell your contact information or spam your email box. All inquiries are kept strictly confidential and resolved securely.
              </p>
            </div>
          </div>

          {/* Right: Active Form Box */}
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
              
              {sent ? (
                <div className="py-8 text-center space-y-3 animate-fade-in">
                  <div className="h-12 w-12 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Message Dispatched!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                    Thank you for your valuable input. Our team will review your suggestions and update our 80-tool registry within the next 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="inline-flex text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
                    Submit Feedback
                  </h2>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-extrabold uppercase text-slate-400 block">Full Name</label>
                      <input 
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Mahmudur Rahman"
                        required
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-extrabold uppercase text-slate-400 block">Email Address</label>
                      <input 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. mahmud@gmail.com"
                        required
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-extrabold uppercase text-slate-400 block">Message Details</label>
                      <textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="What tools would you like us to add, or what mathematical equation needs fixing?"
                        required
                        rows={5}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase py-3.5 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:bg-slate-300 disabled:transform-none flex justify-center items-center gap-2 cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Dispatching Message...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message Securely
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
