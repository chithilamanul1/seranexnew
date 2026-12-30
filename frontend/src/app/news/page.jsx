import React from "react";
import NewsClient from "./NewsClient";

export const metadata = {
  title: "Latest Tech News & Engineering Insights | Seranex Lanka",
  description: "Stay ahead with insights from the Seranex Lanka engineering team on custom software architectures, AI agents, business workflow automation, and digital platforms.",
  alternates: {
    canonical: "https://www.seranex.lk/news",
  },
  openGraph: {
    title: "Latest Tech News & Insights | Seranex Lanka",
    description: "Insights on AI agents, automation, and modern software development from Seranex Lanka.",
    url: "https://www.seranex.lk/news",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function NewsPage() {
  return <NewsClient />;
}
