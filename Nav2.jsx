import { Link } from "react-router-dom";

export default function Nav2() {
  return (
    <>
      {/* PRODUCTS */}
      <li className="has-dd-menu">
        <a role="button" aria-haspopup="true">
          Products{" "}
          <span data-uc-navbar-parent-icon="" className="uc-icon uc-navbar-parent-icon">
            <svg width={12} height={12} viewBox="0 0 12 12">
              <polyline
                fill="none"
                stroke="#fff"
                strokeWidth="1.1"
                points="1 3.5 6 8.5 11 3.5"
              />
            </svg>
          </span>
        </a>

        <div className="uc-navbar-dropdown uc-drop w-100">
          <div
            className="uc-drop-grid row child-cols g-4 uc-grid uc-grid-stack"
            data-uc-grid=""
          >
            <div>
              <ul className="uc-nav uc-navbar-dropdown-nav">
                <li><Link to="/page-integrations">Product 1</Link></li>
                <li><Link to="/page-integrations">Product 2</Link></li>
                <li><Link to="/page-integrations">Product 3</Link></li>
                <li><Link to="/page-integrations">Product 4</Link></li>
                <li><Link to="/page-integrations">Product 5</Link></li>
                <li><Link to="/page-integrations">Product 6</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </li>

      {/* PLATFORM */}
      <li className="has-dd-menu">
        <a role="button" aria-haspopup="true">
          Platform{" "}
          <span data-uc-navbar-parent-icon="" className="uc-icon uc-navbar-parent-icon">
            <svg width={12} height={12} viewBox="0 0 12 12">
              <polyline
                fill="none"
                stroke="#fff"
                strokeWidth="1.1"
                points="1 3.5 6 8.5 11 3.5"
              />
            </svg>
          </span>
        </a>

        <div className="uc-navbar-dropdown uc-drop w-100">
          <div className="uc-drop-grid row child-cols g-4 uc-grid uc-grid-stack">
            <div>
              <ul className="uc-nav uc-navbar-dropdown-nav">
                <li><Link to="/page-products">Feature 1</Link></li>
                <li><Link to="/page-products">Feature 2</Link></li>
                <li><Link to="/page-products">Feature 3</Link></li>
                <li><Link to="/page-products">Feature 4</Link></li>
                <li><Link to="/page-products">Feature 5</Link></li>
                <li><Link to="/page-products">Feature 6</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </li>

      {/* SOLUTIONS */}
      <li className="has-dd-menu">
        <a role="button" aria-haspopup="true">
          Solutions{" "}
          <span data-uc-navbar-parent-icon="" className="uc-icon uc-navbar-parent-icon">
            <svg width={12} height={12} viewBox="0 0 12 12">
              <polyline
                fill="none"
                stroke="#fff"
                strokeWidth="1.1"
                points="1 3.5 6 8.5 11 3.5"
              />
            </svg>
          </span>
        </a>

        <div className="uc-navbar-dropdown uc-drop w-100">
          <div className="uc-drop-grid row child-cols g-4 uc-grid uc-grid-stack">
            <div>
              <ul className="uc-nav uc-navbar-dropdown-nav">
                <li><Link to="/solution-1">Solution 1</Link></li>
                <li><Link to="/solution-2">Solution 2</Link></li>
                <li><Link to="/solution-3">Solution 3</Link></li>
                <li><Link to="/solution-4">Solution 4</Link></li>
                <li><Link to="/solution-5">Solution 5</Link></li>
                <li><Link to="/solution-6">Solution 6</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </li>

      {/* STATIC LINKS */}
      <li>
        <Link to="/blog">Blog</Link>
      </li>

      <li>
        <Link to="/page-career">Career</Link>
      </li>
    </>
  );
}




