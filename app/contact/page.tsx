import { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import ContactClient from "./ContactClient";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us | FreePrompt Support & Feedback",
  description: "Have a question or feedback? Reach out to the FreePrompt team. We are always looking to improve our platform and tools.",
  path: "/contact",
  keywords: ["contact everytool", "support", "feedback"],
});

export default function ContactPage() {
  return <ContactClient />;
}
