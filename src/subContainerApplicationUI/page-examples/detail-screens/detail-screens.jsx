import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import DetailScreens1 from "../../../components/application-ui/page-examples/detail-screens/sidebar_on_dark";
import DetailScreens2 from "../../../components/application-ui/page-examples/detail-screens/stacked";

// First changes
import DetailScreensReact1 from "!!raw-loader!!../../../components/application-ui/page-examples/detail-screens/sidebar_on_dark";
import DetailScreensReact2 from "!!raw-loader!!../../../components/application-ui/page-examples/detail-screens/stacked";

// Second changes
import DetailScreensVUE1 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/detail-screens/sidebar_on_dark.vue";
import DetailScreensVUE2 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/detail-screens/stacked.vue";

// Third changes
import DetailScreensHTML1 from "!!raw-loader!!../../../html/components/application-ui/page-examples/detail-screens/sidebar_on_dark.html";
import DetailScreensHTML2 from "!!raw-loader!!../../../html/components/application-ui/page-examples/detail-screens/stacked.html";

const ComponentData = [
  {
    id: 1,
    component: DetailScreens1,
    rawString_VUE: DetailScreensVUE1,
    rawString_React: DetailScreensReact1,
    rawString_HTML: DetailScreensHTML1,
    title: "Sidebar on Dark",
    DarkTheme: true
  },
  {
    id: 2,
    component: DetailScreens2,
    rawString_VUE: DetailScreensVUE2,
    rawString_React: DetailScreensReact2,
    rawString_HTML: DetailScreensHTML2,
    title: "Stacked",
  },
];

// Use ComponentDataDetailScreens as needed in your application

const DetailScreens = () => {
  return (
    <>
      <BlockBreadCrumb title={"Detail Screens "} />
      {ComponentData.map((obj) => {
        return (
          <PreviewCodeSection
            key={obj?.id}
            Component={obj?.component}
            rawString_VUE={obj?.rawString_VUE}
            rawString_React={obj?.rawString_React}
            rawString_HTML={obj?.rawString_HTML}
            title={obj?.title}
            height={"100vh"}
            DarkTheme={obj?.DarkTheme}
            // classList={" flex justify-center items-center gap-16"}
          />
        );
      })}
    </>
  );
};

export default DetailScreens;
