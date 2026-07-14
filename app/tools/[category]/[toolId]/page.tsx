import * as React from "react";
import { Metadata } from "next";
import { toolsRegistry, categories } from "@/lib/registry";
import { generateSeoContent } from "@/lib/seo-generator";
import { constructMetadata } from "@/lib/seo";
import ToolClient from "./ToolClient";

interface PageProps {
  params: Promise<{
    category: string;
    toolId: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, toolId } = await params;
  
  const tool = toolsRegistry.find(t => t.id === toolId && t.category === category);
  const cat = categories.find(c => c.id === category);

  if (!tool || !cat) {
    return constructMetadata({
      title: "Tool Not Found",
      description: "The requested tool could not be found.",
      path: `/tools/${category}/${toolId}`,
    });
  }

  const seo = generateSeoContent(toolId, tool.name, category, cat.name);

  return constructMetadata({
    title: seo.title,
    description: seo.metaDesc,
    path: `/tools/${category}/${toolId}`,
    keywords: tool.tags,
    publishedTime: "2026-07-13T00:00:00Z",
    modifiedTime: new Date().toISOString(),
  });
}

export default async function ToolPage({ params }: PageProps) {
  // Pass the promise directly to the client component or resolve it
  const resolvedParams = await params;
  
  return <ToolClient params={Promise.resolve(resolvedParams)} />;
}
