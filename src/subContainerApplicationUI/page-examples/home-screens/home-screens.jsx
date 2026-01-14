import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import HomeScreens1 from "../../../components/application-ui/page-examples/home-screens/sidebar_on_dark";
import HomeScreens2 from "../../../components/application-ui/page-examples/home-screens/stacked";

// First changes
import HomeScreensReact1 from "!!raw-loader!!../../../components/application-ui/page-examples/home-screens/sidebar_on_dark";
import HomeScreensReact2 from "!!raw-loader!!../../../components/application-ui/page-examples/home-screens/stacked";

// Second changes
import HomeScreensVUE1 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/home-screens/sidebar_on_dark.vue";
import HomeScreensVUE2 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/home-screens/stacked.vue";

// Third changes
import HomeScreensHTML1 from "!!raw-loader!!../../../html/components/application-ui/page-examples/home-screens/sidebar_on_dark.html";
import HomeScreensHTML2 from "!!raw-loader!!../../../html/components/application-ui/page-examples/home-screens/stacked.html";

const ComponentData = [
  {
    id: 1,
    component: HomeScreens1,
    rawString_VUE: HomeScreensVUE1,
    rawString_React: HomeScreensReact1,
    rawString_HTML: HomeScreensHTML1,
    title: "Sidebar on Dark",
    DarkTheme: true
  },
  {
    id: 2,
    component: HomeScreens2,
    rawString_VUE: HomeScreensVUE2,
    rawString_React: HomeScreensReact2,
    rawString_HTML: HomeScreensHTML2,
    title: "Stacked",
  },
];

const HomeScreens = () => {
  return (
    <>
      <BlockBreadCrumb title={"Home Screens "} />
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

export default HomeScreens;
