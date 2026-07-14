import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Grid, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories, toolsRegistry } from "@/lib/registry";
import { constructMetadata } from "@/lib/seo";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find(c => c.id === slug);

  if (!cat) return constructMetadata({ title: "Category Not Found", description: "", path: "/categories" });

  return constructMetadata({
    title: `${cat.name} | Explore 80+ Specialized Tools`,
    description: cat.description,
    path: `/categories/${slug}`,
    keywords: [cat.name.toLowerCase(), "free online tools", "calculator", "converter"],
  });
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    slug: cat.id,
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const cat = categories.find(c => c.id === slug);

  if (!cat) notFound();

  const categoryTools = toolsRegistry.filter(t => t.category === slug);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow py-12 px-4 max-w-6xl mx-auto w-full space-y-12">
        <div className="space-y-4">
          <Link 
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Categories Hub
          </Link>
          
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-8 w-8 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center">
                <Grid className="h-4 w-4" />
              </div>
              <span className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest">Category Catalog</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {cat.name}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl leading-relaxed">
              {cat.description} Explore our mathematically verified {cat.name} designed for precision and speed.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryTools.map((tool) => (
            <Link 
              key={tool.id} 
              href={`/tools/${cat.id}/${tool.id}`}
              className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 hover:border-indigo-500 hover:-translate-y-1 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {tool.description}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1.5">
                {tool.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-1 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                Launch Utility <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>

        {categoryTools.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-bold">No tools found in this category yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
