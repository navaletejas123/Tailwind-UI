import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import MediaObjects1 from "../../../components/application-ui/layout/media-objects/basic";
import MediaObjects2 from "../../../components/application-ui/layout/media-objects/aligned_to_bottom";
import MediaObjects3 from "../../../components/application-ui/layout/media-objects/aligned_to_center";
import MediaObjects4 from "../../../components/application-ui/layout/media-objects/basic_responsive";
import MediaObjects5 from "../../../components/application-ui/layout/media-objects/media_on_right";
import MediaObjects6 from "../../../components/application-ui/layout/media-objects/nested";
import MediaObjects7 from "../../../components/application-ui/layout/media-objects/stretched_to_fit";
import MediaObjects8 from "../../../components/application-ui/layout/media-objects/wide_responsive";

// First changes
import MediaObjectsReact1 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/basic";
import MediaObjectsReact2 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/aligned_to_bottom";
import MediaObjectsReact3 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/aligned_to_center";
import MediaObjectsReact4 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/basic_responsive";
import MediaObjectsReact5 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/media_on_right";
import MediaObjectsReact6 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/nested";
import MediaObjectsReact7 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/stretched_to_fit";
import MediaObjectsReact8 from "!!raw-loader!!../../../components/application-ui/layout/media-objects/wide_responsive";

// Second changes
import MediaObjectsVUE1 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/basic.vue";
import MediaObjectsVUE2 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/aligned_to_bottom.vue";
import MediaObjectsVUE3 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/aligned_to_center.vue";
import MediaObjectsVUE4 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/basic_responsive.vue";
import MediaObjectsVUE5 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/media_on_right.vue";
import MediaObjectsVUE6 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/nested.vue";
import MediaObjectsVUE7 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/stretched_to_fit.vue";
import MediaObjectsVUE8 from "!!raw-loader!!../../../vue/components/application-ui/layout/media-objects/wide_responsive.vue";

// Third changes
import MediaObjectsHTML1 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/basic.html";
import MediaObjectsHTML2 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/aligned_to_bottom.html";
import MediaObjectsHTML3 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/aligned_to_center.html";
import MediaObjectsHTML4 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/basic_responsive.html";
import MediaObjectsHTML5 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/media_on_right.html";
import MediaObjectsHTML6 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/nested.html";
import MediaObjectsHTML7 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/stretched_to_fit.html";
import MediaObjectsHTML8 from "!!raw-loader!!../../../html/components/application-ui/layout/media-objects/wide_responsive.html";

const ComponentData = [
  {
    id: 1,
    component: MediaObjects1,
    rawString_VUE: MediaObjectsVUE1,
    rawString_React: MediaObjectsReact1,
    rawString_HTML: MediaObjectsHTML1,
    title: "Basic",
  },
  {
    id: 2,
    component: MediaObjects2,
    rawString_VUE: MediaObjectsVUE2,
    rawString_React: MediaObjectsReact2,
    rawString_HTML: MediaObjectsHTML2,
    title: "Aligned to Bottom",
  },
  {
    id: 3,
    component: MediaObjects3,
    rawString_VUE: MediaObjectsVUE3,
    rawString_React: MediaObjectsReact3,
    rawString_HTML: MediaObjectsHTML3,
    title: "Aligned to Center",
  },
  {
    id: 4,
    component: MediaObjects4,
    rawString_VUE: MediaObjectsVUE4,
    rawString_React: MediaObjectsReact4,
    rawString_HTML: MediaObjectsHTML4,
    title: "Basic Responsive",
  },
  {
    id: 5,
    component: MediaObjects5,
    rawString_VUE: MediaObjectsVUE5,
    rawString_React: MediaObjectsReact5,
    rawString_HTML: MediaObjectsHTML5,
    title: "Media on Right",
  },
  {
    id: 6,
    component: MediaObjects6,
    rawString_VUE: MediaObjectsVUE6,
    rawString_React: MediaObjectsReact6,
    rawString_HTML: MediaObjectsHTML6,
    title: "Nested",
  },
  {
    id: 7,
    component: MediaObjects7,
    rawString_VUE: MediaObjectsVUE7,
    rawString_React: MediaObjectsReact7,
    rawString_HTML: MediaObjectsHTML7,
    title: "Stretched to Fit",
  },
  {
    id: 8,
    component: MediaObjects8,
    rawString_VUE: MediaObjectsVUE8,
    rawString_React: MediaObjectsReact8,
    rawString_HTML: MediaObjectsHTML8,
    title: "Wide Responsive",
  },
];



const MediaObjects = () => {
  return (
    <>
      <BlockBreadCrumb title={"Media Objects "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"30vh"}
            DarkTheme={obj?.Dark}
            classList={" flex justify-center m-auto items-center gap-16 md:px-[25vw] "}
          />
        );
      })}
    </>
  );
};

export default MediaObjects;
