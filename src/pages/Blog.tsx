import React from "react";
import Step from "../components/Step";
import ProTipBig from "../components/ProTipBig";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogHero from "../components/BlogHero";
import ContentRenderer from "../components/ContentRenderer";
import { blogData } from "../data/blogContent";

export default function Blog() {
  return (
    <section className="font-montserrat">
      <Navbar />
      <section className="mx-auto mt-5 max-w-7xl px-4 md:px-0">
        <BlogHero
          bannerImage={blogData.bannerImage}
          title={blogData.title}
          authorName={blogData.authorName}
          authorAvatar={blogData.authorAvatar}
        />

        {blogData.steps.map((step) => (
          <Step key={step.number} number={step.number} title={step.title}>
            <ContentRenderer content={step.content} />
          </Step>
        ))}

        {blogData.disclaimer && (
          <ProTipBig>
            <div dangerouslySetInnerHTML={{ __html: blogData.disclaimer }} />
          </ProTipBig>
        )}

        <section className="font-roboto container mx-auto mt-2 flex max-w-7xl items-center justify-between px-4 text-xl font-black md:mt-4 md:text-2xl lg:mt-8 lg:text-3xl xl:mt-12 xl:text-4xl">
          <button className="text-secondary flex cursor-pointer items-center gap-2">
            <img className="w-8 lg:w-12" src="/images/arrow_prev.png" alt="" />
            Previous
          </button>
          <button className="text-secondary flex cursor-pointer items-center gap-2">
            Next
            <img className="w-8 lg:w-12" src="/images/arrow.png" alt="" />
          </button>
        </section>
      </section>
      <Footer />
    </section>
  );
}
