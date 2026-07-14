import * as React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, Clock, User, Calendar, Share2, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/lib/blog";
import { constructMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) return constructMetadata({ title: "Post Not Found", description: "", path: "/blog" });

  return constructMetadata({
    title: `${post.title} | FreePrompt Blog`,
    description: post.excerpt,
    path: `/blog/${slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.date,
  });
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors">
      <Header />

      <main className="flex-grow">
        <article className="max-w-4xl mx-auto py-12 px-4 sm:px-6">
          {/* Breadcrumbs / Back */}
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-1.5 text-xs font-black text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-8 uppercase tracking-widest"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Insights
          </Link>

          {/* Article Header */}
          <header className="space-y-6 mb-12">
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-black uppercase tracking-widest text-slate-400">
              <span className="px-2.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-md border border-indigo-100/30 dark:border-indigo-900/30">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex items-center gap-3 pt-2">
              <div className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center border border-indigo-200 dark:border-indigo-800">
                <User className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">{post.author}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Editorial Team</p>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative h-[300px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl mb-12">
            <Image 
              src={post.image} 
              alt={post.title} 
              fill 
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Content */}
          <div 
            className="prose prose-slate dark:prose-invert max-w-none 
            prose-headings:font-black prose-headings:tracking-tight prose-headings:text-slate-900 dark:prose-headings:text-white
            prose-p:text-slate-600 dark:prose-p:text-slate-400 prose-p:leading-relaxed prose-p:text-base sm:prose-p:text-lg
            prose-li:text-slate-600 dark:prose-li:text-slate-400 prose-li:text-base
            prose-strong:text-slate-900 dark:prose-strong:text-white
            prose-img:rounded-2xl prose-img:border prose-img:border-slate-200 dark:prose-img:border-slate-800"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Footer / Share */}
          <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Share this insight</span>
              <div className="flex items-center gap-2">
                <button className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                  <Share2 className="h-4 w-4" />
                </button>
                <button className="h-9 w-9 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <Link 
              href="/blog" 
              className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform"
            >
              Back to Catalog
            </Link>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
