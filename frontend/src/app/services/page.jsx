import React from "react";
import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Web Design & Software Development Services in Sri Lanka | Seranex Lanka",
  description: "Explore custom web design, software development, e-commerce platforms, and AI automation solutions in Sri Lanka by Seranex Lanka. Built to scale your business.",
  alternates: {
    canonical: "https://www.seranex.lk/services",
  },
  openGraph: {
    title: "Services | Seranex Lanka",
    description: "Custom software, high-performance websites, AI agents, and ROI-driven digital marketing in Sri Lanka.",
    url: "https://www.seranex.lk/services",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function Services() {
  return <ServicesClient />;
}
