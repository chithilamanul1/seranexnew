import React from "react";
import OurWorkClient from "../our-work/OurWorkClient";

export const metadata = {
  title: "Our Work & Client Portfolio | Seranex Lanka",
  description: "Browse completed client projects in travel, transportation, e-commerce, and enterprise software built by Seranex Lanka.",
  alternates: {
    canonical: "https://www.seranex.lk/our-work",
  },
  openGraph: {
    title: "Our Work & Case Studies | Seranex Lanka",
    description: "Case studies and portfolio of completed client projects across travel, e-commerce, hospitality, and corporate industries.",
    url: "https://www.seranex.lk/our-work",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function WorkPage() {
  return <OurWorkClient />;
}
