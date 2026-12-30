import React from "react";
import OurWorkClient from "./OurWorkClient";

export const metadata = {
  title: "Our Work & Portfolio | Custom Web & Software Projects | Seranex Lanka",
  description: "Explore custom software, web design, e-commerce, and AI digital staff projects built by Seranex Lanka for leading businesses in Sri Lanka and globally.",
  alternates: {
    canonical: "https://www.seranex.lk/our-work",
  },
  openGraph: {
    title: "Our Work & Portfolio | Seranex Lanka",
    description: "See how Seranex Lanka builds custom software, websites, and AI automation that helps businesses grow and save time.",
    url: "https://www.seranex.lk/our-work",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function OurWorkPage() {
  return <OurWorkClient />;
}
