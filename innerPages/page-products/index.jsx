import React from "react";
import { Link } from "react-router-dom";
import Header3 from "@/components/headers/Header3";
import Footer3 from "@/components/footers/Footer3";
import Faq from "@/components/innerpages/Faq";
import { platformFeatures } from "@/data/productFeatures";

export default function PlatformPage() {
  return (
    <div className="page-platform section panel overflow-hidden bg-light dark:bg-gray-900">
      {/* Header */}
      <Header3 />

      {/* Main Section */}
      <div className="section-outer panel py-6 xl:py-9">
        <div className="container sm:max-w-lg xl:max-w-xl">
          <div className="section-inner panel">

            {/* Page Header */}
            <div
              className="panel vstack items-center gap-2 xl:gap-3 mb-6 sm:mb-8 lg:mb-9 mx-auto text-center"
              data-anime="onview: -200; targets: >*; translateY: [48, 0]; opacity: [0, 1]; easing: easeOutCubic; duration: 500; delay: anime.stagger(100, {start: 200});"
            >
              <span className="fw-bold py-narrow px-2 border rounded-pill text-primary dark:text-secondary">
               Features
              </span>
              <h2 className="h3 sm:h2 lg:h1 xl:display-6 m-0 text-dark dark:text-white">
                Full Pack of Features and Possibilities of SaaS Sites
              </h2>
            </div>

            {/* Platform Feature Cards */}
            <div
              className="platform-items row child-cols-12 sm:child-cols-6 lg:child-cols-3 g-3 col-match"
              data-anime="onview: -100; targets: >*; translateY: [48, 0]; opacity: [0, 1]; easing: easeOutCubic; duration: 500; delay: anime.stagger(100, {start: 400});"
            >
              {platformFeatures.map((item, index) => (
  <div key={index} className={item.order || ""}>
    <div
      className={`platform-item vstack justify-between gap-6 xl:gap-8 p-4 xl:p-6 rounded-1-5 bg-secondary dark:bg-gray-800 ${item.bgClass || ""}`}
      style={{
        minHeight: "280px",       // ensures all cards have same height
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      {/* Icon */}
      <div
        className="icon-box w-48px h-48px rounded-1-5 cstack"
        style={{ backgroundColor: "rgba(34, 197, 94, 0.12)" }} // green accent
      >
        <img
          className="w-20px xl:w-24px image-filter-green"
          src={item.iconSrc}
          width={24}
          height={24}
          alt={item.alt}
        />
      </div>

      {/* Content */}
      <div className="panel vstack gap-1">
        <h3 className="title h5 xl:h4 m-0 text-dark dark:text-white">{item.title}</h3>
        <p className="desc fs-7 xl:fs-6 text-dark dark:text-white opacity-75 dark:opacity-90">
          {item.description}
        </p>

        {item.link && (
          <Link
            className="uc-link text-primary fs-7 xl:fs-6 fw-bold hstack gap-1 mt-1"
            to={item.link}
          >
            <span>Learn more</span>
            <i className="position-relative icon unicon-arrow-right fw-bold rtl:rotate-180 translate-y-px" />
          </Link>
        )}
      </div>
    </div>
  </div>
))}
            </div>

          </div>
        </div>
      </div>
        <Faq/>

      {/* Footer */}
      <Footer3 />
    </div>
  );
}

