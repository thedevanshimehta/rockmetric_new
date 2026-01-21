import Footer3 from "@/components/footers/Footer3";
import Header3 from "@/components/headers/Header3";
import Hero from "@/components/homes/home-4/Hero";
import Features from "@/components/homes/home-4/Features";
import Cta from "@/components/homes/home-4/Cta";
import Blogs from "@/components/homes/home-4/Blogs";
import Pricing from "@/components/homes/home-4/Pricing";
import Testimonials from "@/components/homes/home-4/Testimonials";
import Faq from "@/components/innerpages/Faq";
import Team from "@/components/homes/home-4/Team";
import Cta2 from "@/components/homes/home-4/Cta2";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Rockmetric | Sales Intelligence Simplified",
  description:
    "Rockmetric helps businesses track, analyze and optimize sales performance with data-driven insights.",
};

export default function HomePage4() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden">
        <Header3 />
<div id="wrapper" className="wrap">
          <Hero />
          <Features />
          <Cta />
          <Pricing/>
          <Testimonials/>
          <Faq/>
          <Team/>
          <Blogs />
          <Cta2/>
        </div>

        <Footer3 />
      </div>
    </>
  );
}

