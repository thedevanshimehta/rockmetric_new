import Header3 from "@/components/headers/Header3";

import Footer3 from "@/components/footers/Footer3";
import Breadcumb from "@/components/otherPages/Breadcumb";
import Privacy from "@/components/otherPages/Privacy";
import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title:
    "Privacy || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function PrivacyPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header3 />
        <div id="wrapper" className="wrap">
          <Breadcumb />
          <Privacy />
        </div>
        <Footer3 />
      </div>
    </>
  );
}
