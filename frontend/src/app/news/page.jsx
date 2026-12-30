import React from "react";
import styles from "../../style";
import { Navbar, Footer } from "../../components";

export const metadata = {
  title: "Latest Tech News & Insights | Seranex Lanka",
  description: "Stay updated with the latest trends in custom software development, AI agents, and intelligent business automation from Seranex Lanka.",
  alternates: {
    canonical: "https://www.seranex.lk/news",
  },
  openGraph: {
    title: "Latest News & Insights | Seranex Lanka",
    description: "Insights on AI agents, automation, and modern software development from Seranex Lanka.",
    url: "https://www.seranex.lk/news",
    siteName: "Seranex Lanka",
    type: "website",
  },
};

const News = () => (
    <div className="w-full overflow-hidden bg-lightBg dark:bg-primary text-lightText dark:text-white min-h-screen flex flex-col justify-between transition-colors duration-300">
        <div className={`${styles.paddingX} ${styles.flexCenter} pt-24`}>
            <div className={`${styles.boxWidth}`}>
                <Navbar />
            </div>
        </div>

        <div className={`bg-lightBg dark:bg-primary ${styles.paddingX} ${styles.flexStart} flex-grow transition-colors duration-300`}>
            <div className={`${styles.boxWidth} py-20`}>
                <h1 className="font-poppins font-semibold xs:text-[48px] text-[40px] text-lightText dark:text-white xs:leading-[76.8px] leading-[66.8px] w-full mb-6">
                    Latest News &amp; Insights
                </h1>
                <p className={`${styles.paragraph} max-w-[800px] mb-10 text-lightDimText dark:text-dimWhite`}>
                    Stay updated with the latest trends in software development and AI automation for businesses.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <article className="p-8 rounded-2xl bg-white dark:bg-black-gradient border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-none">
                        <span className="text-secondary text-sm font-semibold">July 15, 2026</span>
                        <h2 className="text-2xl font-bold my-4 text-lightText dark:text-white">How AI Agents are Changing Small Businesses</h2>
                        <p className="text-lightDimText dark:text-dimWhite mb-4">
                            AI agents are no longer just for tech giants. Small and medium businesses are using them to automate customer support, invoicing, lead qualification, and data entry 24/7.
                        </p>
                    </article>
                    <article className="p-8 rounded-2xl bg-white dark:bg-black-gradient border border-gray-200 dark:border-gray-800 shadow-lg dark:shadow-none">
                        <span className="text-secondary text-sm font-semibold">June 28, 2026</span>
                        <h2 className="text-2xl font-bold my-4 text-lightText dark:text-white">Why Simple Software is Better than Complex Features</h2>
                        <p className="text-lightDimText dark:text-dimWhite mb-4">
                            Many companies waste money on software features they never use. We explain why building simple, focused software creates operational clarity and immediate ROI.
                        </p>
                    </article>
                </div>
            </div>
        </div>

        <div className={`bg-lightBg dark:bg-primary ${styles.paddingX} ${styles.flexCenter} transition-colors duration-300`}>
            <div className={`${styles.boxWidth}`}>
                <Footer />
            </div>
        </div>
    </div>
);

export default News;