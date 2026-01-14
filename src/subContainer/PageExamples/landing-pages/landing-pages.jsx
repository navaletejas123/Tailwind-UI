import React from 'react'
import PreviewCodeSection from '../../../subcomponent/PreviewCode/PreviceCodeSection';


import LandingPages1 from "../../../components/marketing/page-examples/landing-pages/with_screenshots_and_stats";
import LandingPages2 from "../../../components/marketing/page-examples/landing-pages/with_background_image_hero_and_pricing_section";
import LandingPages3 from "../../../components/marketing/page-examples/landing-pages/with_large_screenshot_and_testimonial";
import LandingPages4 from "../../../components/marketing/page-examples/landing-pages/with_screenshots_and_stats";


// Dynamic changes based on the number of import statements
import LandingPagesReact1 from "!!raw-loader!!../../../components/marketing/page-examples/landing-pages/with_screenshots_and_stats";
import LandingPagesReact2 from "!!raw-loader!!../../../components/marketing/page-examples/landing-pages/with_background_image_hero_and_pricing_section";
import LandingPagesReact3 from "!!raw-loader!!../../../components/marketing/page-examples/landing-pages/with_large_screenshot_and_testimonial";
import LandingPagesReact4 from "!!raw-loader!!../../../components/marketing/page-examples/landing-pages/with_screenshots_and_stats";

// Second changes
import LandingPagesVUE1 from "!!raw-loader!!../../../vue/components/marketing/page-examples/landing-pages/with_screenshots_and_stats.vue";
import LandingPagesVUE2 from "!!raw-loader!!../../../vue/components/marketing/page-examples/landing-pages/with_background_image_hero_and_pricing_section.vue";
import LandingPagesVUE3 from "!!raw-loader!!../../../vue/components/marketing/page-examples/landing-pages/with_large_screenshot_and_testimonial.vue";
import LandingPagesVUE4 from "!!raw-loader!!../../../vue/components/marketing/page-examples/landing-pages/with_screenshots_and_stats.vue";

// Third changes
import LandingPagesHTML1 from "!!raw-loader!!../../../html/components/marketing/page-examples/landing-pages/with_screenshots_and_stats.html";
import LandingPagesHTML2 from "!!raw-loader!!../../../html/components/marketing/page-examples/landing-pages/with_background_image_hero_and_pricing_section.html";
import LandingPagesHTML3 from "!!raw-loader!!../../../html/components/marketing/page-examples/landing-pages/with_large_screenshot_and_testimonial.html";
import LandingPagesHTML4 from "!!raw-loader!!../../../html/components/marketing/page-examples/landing-pages/with_screenshots_and_stats.html";
import BlockBreadCrumb from '../../../subcomponent/block-breadcrumb/block-breadcrumb';

const capitalizeString = (str) => {
  // Your implementation for capitalizing a string goes here
  // You can use a library or write your own function to capitalize the string
};

const ComponentData = [
  {
    id: 1,
    component: LandingPages1,
    rawString_VUE: LandingPagesVUE1,
    rawString_React: LandingPagesReact1,
    rawString_HTML: LandingPagesHTML1,
    title: capitalizeString("with_screenshots_and_stats"),
  },
  {
    id: 2,
    component: LandingPages2,
    rawString_VUE: LandingPagesVUE2,
    rawString_React: LandingPagesReact2,
    rawString_HTML: LandingPagesHTML2,
    title: capitalizeString("with_background_image_hero_and_pricing_section"),
  },
  {
    id: 3,
    component: LandingPages3,
    rawString_VUE: LandingPagesVUE3,
    rawString_React: LandingPagesReact3,
    rawString_HTML: LandingPagesHTML3,
    title: capitalizeString("with_large_screenshot_and_testimonial"),
  },
  {
    id: 4,
    component: LandingPages4,
    rawString_VUE: LandingPagesVUE4,
    rawString_React: LandingPagesReact4,
    rawString_HTML: LandingPagesHTML4,
    title: capitalizeString("with_screenshots_and_stats"),
  },
];

const LandingPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"Landing Pages"} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
          />
        );
      })}
    </>
  )
}

export default LandingPages