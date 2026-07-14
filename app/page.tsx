import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import HomeClient from "./HomeClient";

export const metadata: Metadata = constructMetadata({
  title: "FreePrompt | World-Class AI Tools Platform",
  description: "Enterprise-grade AI tools, productivity calculators, and developers utilities. 100% Free, Static, Fast, and Privacy-first.",
  path: "/",
  keywords: ["AI tools", "productivity", "calculators", "online utilities", "free tools"],
});

export default function Home() {
  return <HomeClient />;
}
