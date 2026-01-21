import Header3 from "@/components/headers/Header3";
import Footer3 from "@/components/footers/Footer3";
import Faq from "@/components/innerpages/Faq";
import CareerHero from "@/components/innerpages/CareerHero";
import CareerBenefits from "@/components/innerpages/CareerBenefits";
import CareerOpenings from "@/components/innerpages/CareerOpenings";
import Feedback from "@/components/homes/home-2/Feedback";
import Brands from "@/components/innerpages/Brands";
// import Blogs from "@/components/homes/home-2/Blogs";
import Team from "@/components/innerpages/Team";
import MetaComponent from "@/components/common/MetaComponent";
const metadata = {
  title:
    "Career || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function CareerPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header3 />
        <div id="wrapper" className="wrap">
          <CareerHero />
          <CareerBenefits />
          <CareerOpenings />
          <Feedback />
          <Brands />
          <Team />
          <Faq/>
        </div>
        <Footer3 />
      </div>
    </>
  );
}
