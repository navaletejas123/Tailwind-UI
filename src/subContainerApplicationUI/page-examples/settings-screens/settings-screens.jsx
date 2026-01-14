import React from "react";
import BlockBreadCrumb from "../../../subcomponent/block-breadcrumb/block-breadcrumb";
import PreviewCodeSection from "../../../subcomponent/PreviewCode/PreviceCodeSection";

import SettingsScreens1 from "../../../components/application-ui/page-examples/settings-screens/sidebar_on_dark";
import SettingsScreens2 from "../../../components/application-ui/page-examples/settings-screens/stacked";

// First changes
import SettingsScreensReact1 from "!!raw-loader!!../../../components/application-ui/page-examples/settings-screens/sidebar_on_dark";
import SettingsScreensReact2 from "!!raw-loader!!../../../components/application-ui/page-examples/settings-screens/stacked";

// Second changes
import SettingsScreensVUE1 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/settings-screens/sidebar_on_dark.vue";
import SettingsScreensVUE2 from "!!raw-loader!!../../../vue/components/application-ui/page-examples/settings-screens/stacked.vue";

// Third changes
import SettingsScreensHTML1 from "!!raw-loader!!../../../html/components/application-ui/page-examples/settings-screens/sidebar_on_dark.html";
import SettingsScreensHTML2 from "!!raw-loader!!../../../html/components/application-ui/page-examples/settings-screens/stacked.html";

const ComponentData = [
  {
    id: 1,
    component: SettingsScreens1,
    rawString_VUE: SettingsScreensVUE1,
    rawString_React: SettingsScreensReact1,
    rawString_HTML: SettingsScreensHTML1,
    title: "Sidebar on Dark",
    DarkTheme: true
  },
  {
    id: 2,
    component: SettingsScreens2,
    rawString_VUE: SettingsScreensVUE2,
    rawString_React: SettingsScreensReact2,
    rawString_HTML: SettingsScreensHTML2,
    title: "Stacked",
  },
];

const SettingsScreens = () => {
  return (
    <>
      <BlockBreadCrumb title={"Settings Screens "} />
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

export default SettingsScreens
