import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import AboutPages from "../../../subContainer/PageExamples/about-pages/about-pages";
import LandingPages from "../../../subContainer/PageExamples/landing-pages/landing-pages";
import PricingPages from "../../../subContainer/PageExamples/pricing-pages/pricing-pages";
import Feedback from "../../../subContainer/marketingUI/feedback/feedback";

const PageExamplesRoutes = () => {
  return (
    <Routes>
      <Route path="/about-pages" element={<AboutPages />} />
      <Route path="/landing-pages" element={<LandingPages />} />
      <Route path="/pricing-pages" element={<PricingPages />} />
    
    </Routes>
  );
};

export default PageExamplesRoutes;
