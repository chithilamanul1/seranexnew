import React from "react";
import HomeClient from "./HomeClient";

export const metadata = {
  title: 'Seranex Lanka | Best Web Design & Custom Software Company in Sri Lanka',
  description:
    'Seranex Lanka is a premier web design, web development, and custom software company in Sri Lanka. Build high-performance websites, AI digital staff, and bespoke software.',
  alternates: {
    canonical: 'https://www.seranex.lk/',
  },
  openGraph: {
    title: 'Seranex Lanka | Smart Software & AI Agents Built for Your Business',
    description:
      'We build custom intelligent software and AI digital staff that give businesses operational clarity, speed, and freedom.',
    url: 'https://www.seranex.lk/',
    siteName: 'Seranex Lanka',
    type: 'website',
  },
};

export default function Home() {
  return <HomeClient />;
}
