"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, User, Settings, History, Trash2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ProfilePage() {
  const [history, setHistory] = React.useState<any[]>([]);

  React.useEffect(() => {
    const savedHistory = localStorage.getItem("tool_history");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("tool_history");
    setHistory([]);
  };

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
            Back to Tools
          </Link>

          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest block mb-1">Local Sandbox</span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              User Profile
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              All data is stored locally in your browser. No data is sent to any server.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <History className="h-5 w-5 text-indigo-600" />
              Recent Activity
            </h2>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 min-h-[200px]">
              {history.length > 0 ? (
                <ul className="space-y-3">
                  {history.map((item, i) => (
                    <li key={i} className="flex items-center justify-between text-xs py-2 border-b border-slate-100 dark:border-slate-800 last:border-0">
                      <span className="font-bold">{item.toolName}</span>
                      <span className="text-slate-400">{item.date}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 text-xs py-12">
                  <p>No recent activity found.</p>
                </div>
              )}
              {history.length > 0 && (
                <button 
                  onClick={clearHistory}
                  className="w-full mt-4 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-rose-600 hover:text-rose-700 transition-colors pt-4 border-t border-slate-100 dark:border-slate-800"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear History
                </button>
              )}
            </div>
          </div>

          {/* Local Settings */}
          <div className="space-y-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Settings className="h-5 w-5 text-indigo-600" />
              Local Settings
            </h2>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Preferred Unit System</label>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold">Metric</button>
                  <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">Imperial</button>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Interface Theme</label>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">System</button>
                  <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">Light</button>
                  <button className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">Dark</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
