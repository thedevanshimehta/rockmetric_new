import React from "react";
import { Link } from "react-router-dom";
import { platformFeatures } from "@/data/platformFeatures";

export default function PlatformFeatures() {
  return (
    <>

      <div className="main-features section panel overflow-hidden bg-white dark:bg-gray-900">
        <div className="section-outer panel py-6 xl:py-9">
          <div className="container sm:max-w-lg xl:max-w-xl">
            <div className="section-inner panel">

              {/* Header */}
              <div className="panel vstack items-center gap-2 xl:gap-3 mb-6 sm:mb-8 lg:mb-9 mx-auto text-center">
                <span className="fw-bold py-narrow px-2 border rounded-pill text-primary dark:text-secondary">
                  Platform
                </span>
                <h2 className="h3 sm:h2 lg:h1 xl:display-6 m-0">
                  A complete data intelligence platform
                </h2>
                <p className="fs-7 sm:fs-6 lg:fs-5 xl:fs-4 text-opacity-70">
                  Everything you need to connect, explore, analyze and activate your data – all in one place.
                </p>
              </div>

              {/* Grid */}
              <div className="features-items row child-cols-12 sm:child-cols-6 lg:child-cols-4 g-3 col-match">
                {platformFeatures.map((item, index) => (
                  <div key={index}>
                    <div className="features-item vstack justify-between gap-5 p-4 xl:p-6 rounded-2 bg-light dark:bg-gray-800 h-100">

                      <div className="icon-box w-48px h-48px rounded-1-5 cstack bg-primary">
                        <img
                          className="w-24px text-white image-filter-white"
                          src={item.icon}
                          width={24}
                          height={24}
                          alt={item.title}
                        />
                      </div>

                      <div className="panel vstack gap-1">
                        <h3 className="title h5 xl:h4 m-0">{item.title}</h3>
                        <p className="desc fs-7 xl:fs-6 text-opacity-70">
                          {item.description}
                        </p>

                        {item.link && (
                          <Link
                            to={item.link}
                            className="uc-link dark:text-secondary fs-7 xl:fs-6 fw-bold hstack gap-1 mt-1"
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
      </div>
    </>
  );
}

