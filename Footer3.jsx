import React from "react";
import { Link } from "react-router-dom";
import LanguageSelect from "../common/LanguageSelect";
import { socialLinks } from "@/data/footer";

export default function Footer3() {
  return (
    <footer
      id="uc-footer"
      className="uc-footer panel py-4 lg:py-6 xl:py-9 overflow-hidden"
    >
      <div className="container max-w-xl">
        <div className="footer-inner vstack gap-4 lg:gap-6 xl:gap-8">

          {/* TOP LOGO STRIP */}
          <div className="uc-footer-top panel p-4 lg:p-6 rounded-1-5 lg:rounded-2 bg-secondary dark:bg-gray-800">
            <div className="vstack lg:hstack gap-4 justify-between">
              <div>
                <div className="uc-logo">
                  <Link className="panel text-none" to="/" style={{ width: 140 }}>
                    <img
                      className="dark:d-none"
                      alt="Rockmetric"
                      src="/assets/images/common/rockmetric-dark.png"
                      width="117"
                      height="40"
                    />
                    <img
                      className="d-none dark:d-block"
                      alt="Rockmetric"
                      src="/assets/images/common/rockmetric-light.png"
                      width="117"
                      height="40"
                    />
                  </Link>
                </div>
                <p className="fs-6 mt-2 opacity-70 max-w-300px">
                  Rockmetric helps businesses track, analyze and optimize sales performance with data-driven insights.
                </p>
              </div>
            </div>
          </div>

          {/* NAV COLUMNS */}
          <div className="uc-footer-nav panel">
            <div className="row child-cols-6 sm:child-cols col-match g-4">

              {/* PRODUCTS */}
              <div>
                <ul className="nav-y gap-1 fw-medium">
                  <li className="uc-nav-header opacity-60 lg:mb-2">Products</li>
                  <li><a href="#">Product Analytics</a></li>
                  <li><a href="#">Sales Intelligence</a></li>
                  <li><a href="#">Revenue Insights</a></li>
                </ul>
              </div>

              {/* PLATFORM */}
              <div>
                <ul className="nav-y gap-1 fw-medium">
                  <li className="uc-nav-header opacity-60 lg:mb-2">Platform</li>
                  <li><Link to="/page-features">Features</Link></li>
                  <li><a href="#">Integrations</a></li>
                  <li><a href="#">Security</a></li>
                </ul>
              </div>

              {/* SOLUTIONS */}
              <div>
                <ul className="nav-y gap-1 fw-medium">
                  <li className="uc-nav-header opacity-60 lg:mb-2">Solutions</li>
                  <li><a href="#">For Sales Teams</a></li>
                  <li><a href="#">For Marketing</a></li>
                  <li><a href="#">For Leadership</a></li>
                </ul>
              </div>

              {/* COMPANY */}
              <div>
                <ul className="nav-y gap-1 fw-medium">
                  <li className="uc-nav-header opacity-60 lg:mb-2">Company</li>
                  <li><Link to="/page-about">About</Link></li>
                  <li><Link to="/page-career">Careers</Link></li>
                  <li><Link to="/blog">Blog</Link></li>
                  <li><Link to="/page-contact">Contact Us</Link></li>
                  <li><Link to="/faq">FAQ</Link></li>
                </ul>
              </div>

              {/* LEGAL */}
              <div>
                <ul className="nav-y gap-1 fw-medium">
                  <li className="uc-nav-header opacity-60 lg:mb-2">Legal</li>
                  <li><Link to="/page-terms">Terms</Link></li>
                  <li><Link to="/page-privacy">Privacy</Link></li>
                </ul>
              </div>

            </div>
          </div>

          {/* BOTTOM STRIP */}
          <div className="uc-footer-bottom panel vstack gap-4 pt-4 lg:pt-6 border-top dark:text-white">
            <div className="vstack sm:hstack justify-center items-center gap-1 lg:gap-2">
              <p className="opacity-60">© {new Date().getFullYear()} Rockmetric. All rights reserved.</p>
            </div>

            <div className="hstack justify-center gap-2 lg:gap-3">
              <ul className="nav-x gap-2">
                {socialLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>
                      <i className={`icon icon-2 ${link.iconClass}`} />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="vr" />
              <LanguageSelect />
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

