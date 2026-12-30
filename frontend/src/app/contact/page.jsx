import React from "react";
import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us | Get a Quote for Custom Software & AI | Seranex Lanka",
  description: "Contact Seranex Lanka today to discuss your software development, web design, or AI automation needs. Phone: +94 72 838 2638, Email: info@seranex.lk.",
  alternates: {
    canonical: "https://www.seranex.lk/contact",
  },
  openGraph: {
    title: "Contact Seranex Lanka | Custom Software & AI Solutions",
    description: "Get in touch with Seranex Lanka to discuss custom software, web development, and AI digital staff for your business.",
    url: "https://www.seranex.lk/contact",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
