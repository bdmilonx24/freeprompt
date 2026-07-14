import { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

export function constructMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/og-image.png",
  type = "website",
  publishedTime,
  modifiedTime,
  author = "FreePrompt Team",
}: SEOProps): Metadata {
  const url = `https://freeprompt.pro${path}`;

  return {
    title,
    description,
    keywords: [...keywords, "AI prompts", "free AI tools", "prompt engineering", "FreePrompt"],
    authors: [{ name: author }],
    creator: author,
    publisher: "FreePrompt",
    alternates: {
      canonical: url,
      languages: {
        "en-US": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "FreePrompt",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@everytool",
      site: "@everytool",
    },
    robots: {
      index: true,
      follow: true,
      nocache: true,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "publish-date": publishedTime || new Date().toISOString(),
      "author-tag": author,
    },
  };
}
