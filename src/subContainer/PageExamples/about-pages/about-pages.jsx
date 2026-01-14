import React from "react";
import { capitalizeString } from "../../../common/StringOpration/capitalizeString";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";

import AboutPages1 from "../../../components/marketing/page-examples/about-pages/dark";
import AboutPages2 from "../../../components/marketing/page-examples/about-pages/with_image_tiles";
import AboutPages3 from "../../../components/marketing/page-examples/about-pages/with_timeline_and_stats";

// First changes
import AboutPagesReact1 from "!!raw-loader!!../../../components/marketing/page-examples/about-pages/dark";
import AboutPagesReact2 from "!!raw-loader!!../../../components/marketing/page-examples/about-pages/with_image_tiles";
import AboutPagesReact3 from "!!raw-loader!!../../../components/marketing/page-examples/about-pages/with_timeline_and_stats";

// Second changes
import AboutPagesVUE1 from "!!raw-loader!!../../../vue/components/marketing/page-examples/about-pages/dark.vue";
import AboutPagesVUE2 from "!!raw-loader!!../../../vue/components/marketing/page-examples/about-pages/with_image_tiles.vue";
import AboutPagesVUE3 from "!!raw-loader!!../../../vue/components/marketing/page-examples/about-pages/with_timeline_and_stats.vue";

// Third changes
import AboutPagesHTML1 from "!!raw-loader!!../../../html/components/marketing/page-examples/about-pages/dark.html";
import AboutPagesHTML2 from "!!raw-loader!!../../../html/components/marketing/page-examples/about-pages/with_image_tiles.html";
import AboutPagesHTML3 from "!!raw-loader!!../../../html/components/marketing/page-examples/about-pages/with_timeline_and_stats.html";

const ComponentData = [
  {
    id: 1,
    component: AboutPages1,
    rawString_VUE: AboutPagesVUE1,
    rawString_React: AboutPagesReact1,
    rawString_HTML: AboutPagesHTML1,
    title: capitalizeString("bottom_aligned"),
  },
  {
    id: 2,
    component: AboutPages1,
    rawString_VUE: AboutPagesVUE2,
    rawString_React: AboutPagesReact2,
    rawString_HTML: AboutPagesHTML2,
    title: capitalizeString("with_image_tiles"),
  },
  {
    id: 3,
    component: AboutPages1,
    rawString_VUE: AboutPagesVUE3,
    rawString_React: AboutPagesReact3,
    rawString_HTML: "AboutPagesHTML3",
    title: capitalizeString("with_timeline_and_stats"),
  },
];

const AboutPages = () => {
  return (
    <>
      <BlockBreadCrumb title={"About Pages"} />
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
  );
};

export default AboutPages;
