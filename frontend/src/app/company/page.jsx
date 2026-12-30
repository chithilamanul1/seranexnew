import React from "react";
import CompanyClient from "./CompanyClient";

export const metadata = {
  title: "About Us | Custom Software & AI Automation Company | Seranex Lanka",
  description: "Learn about Seranex Lanka, founded by Chithila Manul. We build intelligent custom software and AI digital workers to remove operational friction for businesses.",
  alternates: {
    canonical: "https://www.seranex.lk/company",
  },
  openGraph: {
    title: "About Seranex Lanka | Founded on Freedom",
    description: "Seranex Lanka builds intelligent custom software and AI digital workers that give businesses operational clarity, speed, and freedom.",
    url: "https://www.seranex.lk/company",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function Company() {
  return <CompanyClient />;
}
