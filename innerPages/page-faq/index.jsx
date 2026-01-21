import React from "react";
import Header3 from "@/components/headers/Header3";
import Footer3 from "@/components/footers/Footer3";
import Faq from "@/components/innerpages/Faq";

export default function FaqPage() {
  return (
    <div className="page-faq uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden">
      <Header3 />

      <div id="wrapper" className="wrap">
        <Faq />
      </div>

      <Footer3 />
    </div>
  );
}
