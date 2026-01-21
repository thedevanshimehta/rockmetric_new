import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav2 from "./component/Nav2";

import { openMobileMenu } from "@/utlis/toggleMobileMenu";
import { openContactModal } from "@/utlis/toggleContactModal";

export default function Header3() {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [scrollingUp, setScrollingUp] = useState(false);

  useEffect(() => {
    setPrevScrollPos(window.pageYOffset);
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      const isScrollingUp = currentScrollPos < prevScrollPos;

      setScrollingUp(currentScrollPos <= 80 ? false : isScrollingUp);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  return (
    <header
      style={{ "--uc-nav-height": "80px !important" }}
      className={`uc-header header-default uc-navbar-sticky-wrap z-999 uc-sticky ${
        scrollingUp ? " uc-sticky-below uc-sticky-fixed headerFixed" : ""
      }`}
      data-uc-sticky="start: 100vh; show-on-up: true; animation: uc-animation-slide-top; sel-target: .uc-navbar-container; cls-active: uc-navbar-sticky; cls-inactive: uc-navbar-transparent; end: !*;"
    >
      <nav
        className={`uc-navbar-container uc-navbar-float ft-tertiary z-1 ${
          scrollingUp ? "uc-navbar-sticky" : "uc-navbar-transparent"
        }`}
      >
        <div className="container max-w-xl">
          <div className="uc-navbar min-h-64px lg:min-h-80px text-gray-900 dark:text-white">

            {/* LEFT SIDE */}
            <div className="uc-navbar-left">
              <div className="uc-logo text-dark dark:text-white">
                <Link className="panel text-none" to={`/`} style={{ width: 140 }}>
                  <img
                    className="dark:d-none"
                    alt="Rockmetric"
                    src="/assets/images/common/rockmetric-dark.png"
                    width="140"
                  />
                  <img
                    className="d-none dark:d-block"
                    alt="Rockmetric"
                    src="/assets/images/common/rockmetric-light.png"
                    width="140"
                  />
                </Link>
              </div>

              <ul className="uc-navbar-nav gap-3 xl:gap-4 d-none lg:d-flex fw-medium ltr:ms-2 ltr:xl:ms-4">
                <Nav2 />
              </ul>
            </div>

            {/* RIGHT SIDE */}
            <div className="uc-navbar-right ms-auto">
              <ul className="uc-navbar-nav gap-2 xl:gap-3 d-none lg:d-flex fw-medium items-center">

                {/* LOGIN */}
                <li>
                  <Link to="/sign-in-2" className="uc-link">
                    Log in
                  </Link>
                </li>

                {/* SEND INQUIRY */}
                <li>
                  <button
                    type="button"
                    onClick={openContactModal}
                    className="btn btn-sm btn-primary rounded-default text-white"
                  >
                    Send Inquiry
                  </button>
                </li>

              </ul>

              {/* MOBILE MENU TOGGLE */}
              <a
                className="d-block lg:d-none uc-icon uc-navbar-toggle-icon"
                onClick={openMobileMenu}
              >
                <svg width={20} height={20} viewBox="0 0 20 20">
                  <rect y={3} width={20} height={2} />
                  <rect y={9} width={20} height={2} />
                  <rect y={15} width={20} height={2} />
                </svg>
              </a>
            </div>

          </div>
        </div>
      </nav>
    </header>
  );
}



